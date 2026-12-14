"""Rings + gravity What-If plates (2026-12-14): python rings.py -- --what ringearth|skyline|runway|scale --out x.png [--samples N] [--res WxH] [--variant v]"""
import bpy, sys, math, random, argparse
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
p = argparse.ArgumentParser(); p.add_argument('--what', default='pole'); p.add_argument('--out', default='/tmp/x.png')
p.add_argument('--samples', type=int, default=12); p.add_argument('--res', default='1600x900'); p.add_argument('--variant', default='')
a = p.parse_args(argv)
C = bpy.context; S = C.scene
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context
random.seed(7)


def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)


def setin(n, names, v):
    for k in names:
        if k in n.inputs: n.inputs[k].default_value = v; return


def pmat(name, hexc, rough=0.5, metal=0.0, emis=None, estr=0.0, trans=0.0, ior=1.33):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    setin(b, ['Base Color'], (*srgb(hexc), 1)); setin(b, ['Roughness'], rough); setin(b, ['Metallic'], metal)
    if trans: setin(b, ['Transmission Weight', 'Transmission'], trans); setin(b, ['IOR'], ior)
    if emis: setin(b, ['Emission Color', 'Emission'], (*srgb(emis), 1)); setin(b, ['Emission Strength'], estr)
    return m


def smooth(o):
    for f in o.data.polygons: f.use_smooth = True


def camera(loc, tgt, lens):
    bpy.ops.object.empty_add(location=tgt); t = C.active_object
    bpy.ops.object.camera_add(location=loc); c = C.active_object; c.data.lens = lens
    k = c.constraints.new('TRACK_TO'); k.target = t; k.track_axis = 'TRACK_NEGATIVE_Z'; k.up_axis = 'UP_Y'
    S.camera = c


def sun(rot, power, col='#FFF4E0', ang=1.0):
    bpy.ops.object.light_add(type='SUN', rotation=tuple(math.radians(r) for r in rot))
    l = C.active_object; l.data.energy = power; l.data.color = srgb(col); l.data.angle = math.radians(ang)


def displace(o, tex, scale, strength, sub=0):
    if sub:
        m = o.modifiers.new('s', 'SUBSURF'); m.levels = sub; m.render_levels = sub
    t = bpy.data.textures.new('t', tex)
    if hasattr(t, 'noise_scale'): t.noise_scale = scale
    d = o.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = strength


def sky(bottom, mid, top, strength=1.0):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; nt = w.node_tree
    bg = nt.nodes['Background']; tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].position = 0.0; el[0].color = (*srgb(bottom), 1); el[1].position = 0.45; el[1].color = (*srgb(top), 1)
    e = el.new(0.1); e.color = (*srgb(mid), 1)
    nt.links.new(sep.outputs['Z'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = strength


def stars(n=400, r=1400, zmin=0.05):
    sm = pmat('star', '#FFFFFF', emis='#FFFFFF', estr=25)
    for i in range(n):
        th = random.uniform(0, 2 * math.pi); ph = random.uniform(zmin, 1.3)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.5, 1.8),
            location=(r * math.cos(ph) * math.cos(th), r * math.cos(ph) * math.sin(th), r * math.sin(ph)))
        C.active_object.data.materials.append(sm)


def ground(size, mat, tex='CLOUDS', scale=6.0, strength=2.0, sub=6):
    bpy.ops.mesh.primitive_plane_add(size=size); g = C.active_object
    displace(g, tex, scale, strength, sub); smooth(g); g.data.materials.append(mat); return g


rx, ry = map(int, a.res.split('x'))
S.render.resolution_x = rx; S.render.resolution_y = ry
S.render.engine = 'CYCLES'; S.cycles.samples = a.samples; S.cycles.use_denoising = True
S.cycles.max_bounces = 4; S.cycles.caustics_reflective = False; S.cycles.caustics_refractive = False
S.view_settings.view_transform = 'AgX'
try: S.view_settings.look = 'AgX - Punchy'
except Exception: pass
S.render.image_settings.file_format = 'PNG'
random.seed(7)

def earth_globe(Rr):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=Rr); e = C.active_object; smooth(e)
    m = bpy.data.materials.new('earth'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.6
    n.inputs['Detail'].default_value = 12; n.inputs['Roughness'].default_value = 0.62
    nt.links.new(tc.outputs['Normal'], n.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].position = 0.50; el[0].color = (*srgb('#0B3D7A'), 1); el[1].position = 0.56; el[1].color = (*srgb('#3C6B2E'), 1)
    e2 = el.new(0.53); e2.color = (*srgb('#C9B47A'), 1); e3 = el.new(0.64); e3.color = (*srgb('#7A6A45'), 1)
    nt.links.new(n.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    setin(b, ['Roughness'], 0.5); e.data.materials.append(m)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=Rr * 1.008); cl = C.active_object; smooth(cl)
    m = bpy.data.materials.new('cloud'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 4
    n.inputs['Detail'].default_value = 10; nt.links.new(tc.outputs['Normal'], n.inputs['Vector'])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 0.52; mr.inputs[2].default_value = 0.7
    nt.links.new(n.outputs['Fac'], mr.inputs[0]); nt.links.new(mr.outputs[0], b.inputs['Alpha'])
    setin(b, ['Base Color'], (1, 1, 1, 1)); setin(b, ['Roughness'], 0.9); cl.data.materials.append(m)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=Rr * 1.035); at = C.active_object; smooth(at)
    m = bpy.data.materials.new('atm'); m.use_nodes = True; nt = m.node_tree; out = nt.nodes['Material Output']
    nt.nodes.remove(nt.nodes['Principled BSDF'])
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = 0.25
    pw = nt.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.5
    nt.links.new(lw.outputs['Facing'], pw.inputs[0])
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (*srgb('#4FA8FF'), 1); em.inputs[1].default_value = 3.0
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(pw.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs[0]); at.data.materials.append(m); at.visible_shadow = False
    return e

def ring(r0, r1, tilt_deg):
    # flat annulus, banded like Saturn's (cream/gold/grey with a dark Cassini-style gap); alpha via bands
    bpy.ops.mesh.primitive_circle_add(vertices=256, radius=r1, fill_type='NOTHING'); o = C.active_object
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.extrude_region_move(TRANSFORM_OT_translate={'value': (0, 0, 0)}); bpy.ops.transform.resize(value=(r0 / r1, r0 / r1, 1))
    bpy.ops.object.mode_set(mode='OBJECT')
    m = bpy.data.materials.new('ring'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); vl = nt.nodes.new('ShaderNodeVectorMath'); vl.operation = 'LENGTH'
    nt.links.new(tc.outputs['Object'], vl.inputs[0])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = r0; mr.inputs[2].default_value = r1
    nt.links.new(vl.outputs['Value'], mr.inputs[0])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    stops = [(0.0, '#6E6254', 0.25), (0.12, '#A8957A', 0.55), (0.3, '#E9D8B4', 0.95), (0.52, '#F4E6C6', 1.0), (0.6, '#1A1610', 0.05),
             (0.64, '#CDB894', 0.8), (0.85, '#BFAA88', 0.7), (0.9, '#6E6254', 0.15), (0.94, '#D7C49F', 0.6), (1.0, '#8C7C64', 0.2)]
    el[0].position = stops[0][0]; el[0].color = (*srgb(stops[0][1]), stops[0][2]); el[1].position = stops[-1][0]; el[1].color = (*srgb(stops[-1][1]), stops[-1][2])
    for p_, c_, a_ in stops[1:-1]:
        e = el.new(p_); e.color = (*srgb(c_), a_)
    nt.links.new(mr.outputs[0], ramp.inputs[0]); nt.links.new(ramp.outputs['Color'], b.inputs['Base Color'])
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 400; nt.links.new(vl.outputs['Value'], nz.inputs['Vector'])
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; nt.links.new(ramp.outputs['Alpha'], mul.inputs[0])
    m2 = nt.nodes.new('ShaderNodeMapRange'); m2.inputs[3].default_value = 0.7; m2.inputs[4].default_value = 1.0; nt.links.new(nz.outputs['Fac'], m2.inputs[0])
    nt.links.new(m2.outputs[0], mul.inputs[1]); nt.links.new(mul.outputs[0], b.inputs['Alpha'])
    setin(b, ['Roughness'], 0.8)
    setin(b, ['Emission Color'], (*srgb('#F4E6C6'), 1)); setin(b, ['Emission Strength'], 0.0)
    o.data.materials.append(m); o.rotation_euler = (math.radians(tilt_deg), 0, 0)
    return o

def starfield(n=500, r=1500):
    sm = pmat('star', '#FFFFFF', emis='#FFFFFF', estr=30)
    for i in range(n):
        th = random.uniform(0, 2 * math.pi); ph = random.uniform(-1.3, 1.3)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.6, 2.2),
            location=(r * math.cos(ph) * math.cos(th), r * math.cos(ph) * math.sin(th), r * math.sin(ph)))
        C.active_object.data.materials.append(sm)

if a.what == 'ringearth':
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.0003, 0.0004, 0.0012, 1)
    Rr = 100
    earth_globe(Rr); ring(Rr * 1.35, Rr * 2.4, 0)
    starfield()
    def sun_from(loc, power):
        bpy.ops.object.light_add(type='SUN', location=loc); l = C.active_object; l.data.energy = power; l.data.color = srgb('#FFF2DE'); l.data.angle = math.radians(0.5)
        bpy.ops.object.empty_add(location=(0, 0, 0)); t = C.active_object
        k = l.constraints.new('TRACK_TO'); k.target = t; k.track_axis = 'TRACK_NEGATIVE_Z'; k.up_axis = 'UP_Y'
    if a.variant == 'shadow':
        # sun well above the ring plane -> ring shadow band across the southern-side tropics, seen from below the plane
        sun_from((-300, -300, 260), 5.0)
        camera((-120, -330, -95), (0, 0, -20), 38)
    elif a.variant == 'edge':
        sun_from((300, -200, 120), 5.0)
        camera((40, -420, 26), (0, 0, 0), 38)
    else:
        sun_from((-400, -150, 160), 5.0)
        camera((0, -470, 150), (-20, 0, -10), 36)

elif a.what == 'skyline':
    # New-York-like skyline at blue hour from a low street-level angle; most of the frame is sky (rings get drawn in 2.5D)
    sky('#FFB27A', '#6A6FB8', '#0B1236', 1.0)
    bpy.ops.mesh.primitive_plane_add(size=2000); g = C.active_object; g.data.materials.append(pmat('g', '#101218', rough=0.7))
    glass = pmat('glass', '#2B3A5C', rough=0.12, metal=0.7); stone = pmat('stone', '#3A3E4A', rough=0.5, metal=0.2)
    lit = pmat('lit', '#FFC46B', emis='#FFC46B', estr=4)
    for i in range(-40, 41):
        for j in range(0, 4):
            if random.random() < 0.3: continue
            h = random.uniform(30, 90) * (2.6 if random.random() < 0.08 else 1) * (1.4 if abs(i) < 10 else 1)
            x = i * 13 + random.uniform(-3, 3); y = 300 + j * 30
            bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, h / 2)); c = C.active_object; c.scale = (random.uniform(8, 12), 12, h)
            c.data.materials.append(glass if random.random() < 0.6 else stone)
            for k in range(int(h / 9)):
                if random.random() < 0.45:
                    bpy.ops.mesh.primitive_plane_add(size=1, location=(x + random.uniform(-3, 3), y - 6.05, 4 + k * 9))
                    p_ = C.active_object; p_.scale = (random.uniform(1.5, 4), 1, 1.6); p_.rotation_euler = (math.radians(90), 0, 0); p_.data.materials.append(lit)
    sun((95, 0, 200), 0.6, '#FF9A6A', 2)
    camera((0, -60, 2), (0, 300, 120), 22)

elif a.what == 'runway':
    # long concrete runway at hot noon, heat haze sky, centreline stripes, terminal far away
    sky('#F2E6D2', '#BFD3E6', '#4C7FB8', 1.2)
    bpy.ops.mesh.primitive_plane_add(size=3000); g = C.active_object; g.data.materials.append(pmat('dirt', '#A89870', rough=0.95))
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 900, 0.02)); r_ = C.active_object; r_.scale = (60, 2000, 1); r_.data.materials.append(pmat('asph', '#3B3B3E', rough=0.8))
    wht = pmat('w', '#F2F2F2', rough=0.6)
    for k in range(60):
        bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 20 + k * 40, 0.05)); s_ = C.active_object; s_.scale = (1.2, 18, 1); s_.data.materials.append(wht)
    for sx in (-27, 27):
        bpy.ops.mesh.primitive_plane_add(size=1, location=(sx, 900, 0.05)); s_ = C.active_object; s_.scale = (1.0, 2000, 1); s_.data.materials.append(wht)
    for k in range(8):
        for sx in (-18, -12, 12, 18):
            bpy.ops.mesh.primitive_plane_add(size=1, location=(sx, 6 + k * 0.1, 0.05)); s_ = C.active_object; s_.scale = (3, 40, 1); s_.data.materials.append(wht)
    for i in range(6):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(-180 + i * 30, 1500, 10)); c = C.active_object; c.scale = (26, 20, 20); c.data.materials.append(pmat('t', '#C9CED6', rough=0.3, metal=0.4))
    bpy.ops.mesh.primitive_cylinder_add(radius=4, depth=50, location=(150, 1400, 25)); C.active_object.data.materials.append(pmat('tw', '#D8D8D8', rough=0.4))
    sun((30, 0, 160), 4.5, '#FFF1DA', 1.0)
    camera((0, -30, 7), (0, 400, 4), 30)

elif a.what == 'scale':
    # bathroom scale on a tiled floor, soft window light from the left, top-down 3/4 view
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (*srgb('#C9D6E6'), 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.5
    bpy.ops.mesh.primitive_plane_add(size=40); fl = C.active_object
    m = bpy.data.materials.new('tile'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    ck = nt.nodes.new('ShaderNodeTexBrick'); ck.inputs['Scale'].default_value = 1.2; ck.offset = 0.0
    ck.inputs['Color1'].default_value = (*srgb('#E8E4DC'), 1); ck.inputs['Color2'].default_value = (*srgb('#DCD6CC'), 1); ck.inputs['Mortar'].default_value = (*srgb('#8E8A82'), 1)
    ck.inputs['Mortar Size'].default_value = 0.01; ck.inputs['Brick Width'].default_value = 1.0; ck.inputs['Row Height'].default_value = 1.0
    nt.links.new(ck.outputs['Color'], b.inputs['Base Color']); setin(b, ['Roughness'], 0.25); fl.data.materials.append(m)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.25)); sc = C.active_object; sc.scale = (3.2, 3.2, 0.5)
    bv = sc.modifiers.new('b', 'BEVEL'); bv.width = 0.35; bv.segments = 8; sc.data.materials.append(pmat('sc', '#F4F6F8', rough=0.15, metal=0.0))
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0.95, 0.51)); d = C.active_object; d.scale = (1.3, 0.55, 0.03)
    bv = d.modifiers.new('b', 'BEVEL'); bv.width = 0.08; bv.segments = 4; d.data.materials.append(pmat('disp', '#0B1A12', rough=0.1, emis='#123A26', estr=0.6))
    for sx in (-0.75, 0.75):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(sx, -0.45, 0.51)); p_ = C.active_object; p_.scale = (1.0, 1.6, 0.02)
        bv = p_.modifiers.new('b', 'BEVEL'); bv.width = 0.2; bv.segments = 6; p_.data.materials.append(pmat('pad', '#B8BEC6', rough=0.6))
    bpy.ops.object.light_add(type='AREA', location=(-8, -2, 9)); L = C.active_object; L.data.energy = 3000; L.data.size = 6; L.rotation_euler = (0, math.radians(-40), 0)
    sun((50, 0, -40), 1.5, '#FFE9CC', 3)
    camera((0, -7.5, 8.5), (0, 0.15, 0), 42)

bpy.ops.render.render(write_still=False)
bpy.data.images['Render Result'].save_render(a.out)
print('WROTE', a.out)
