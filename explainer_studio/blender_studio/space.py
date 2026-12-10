"""Space plates: python space.py -- --what earth|iss --out x.png [--samples N] [--res WxH]"""
import bpy, sys, math, argparse, random
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
p = argparse.ArgumentParser(); p.add_argument('--what', default='earth'); p.add_argument('--out', default='/tmp/x.png')
p.add_argument('--samples', type=int, default=48); p.add_argument('--res', default='1920x1080')
a = p.parse_args(argv)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]
def setin(n, names, v):
    for k in names:
        if k in n.inputs: n.inputs[k].default_value = v; return
def pmat(name, hexc, rough=0.4, metal=0.0, coat=0.0, emis=None, estr=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    setin(b, ['Base Color'], (*srgb(hexc), 1)); setin(b, ['Roughness'], rough); setin(b, ['Metallic'], metal)
    setin(b, ['Coat Weight'], coat)
    if emis: setin(b, ['Emission Color'], (*srgb(emis), 1)); setin(b, ['Emission Strength'], estr)
    return m
def smooth(o, sub=0):
    if sub:
        s = o.modifiers.new('s', 'SUBSURF'); s.levels = sub; s.render_levels = sub
    for f in o.data.polygons: f.use_smooth = True
def empty(loc):
    e = bpy.data.objects.new('e', None); e.location = loc; C.collection.objects.link(e); return e
def camera(loc, tgt, lens):
    cd = bpy.data.cameras.new('c'); cd.lens = lens; cd.clip_end = 5000
    cam = bpy.data.objects.new('c', cd); cam.location = loc; C.collection.objects.link(cam); S.camera = cam
    c = cam.constraints.new('TRACK_TO'); c.target = empty(tgt); c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
def sun(rot, power, col='#FFF4E0'):
    d = bpy.data.lights.new('sun', 'SUN'); d.energy = power; d.color = srgb(col); d.angle = math.radians(0.6)
    o = bpy.data.objects.new('sun', d); o.rotation_euler = [math.radians(x) for x in rot]; C.collection.objects.link(o)

w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (0.0005, 0.0008, 0.002, 1)
rx, ry = map(int, a.res.split('x'))
S.render.resolution_x = rx; S.render.resolution_y = ry
S.render.engine = 'CYCLES'; S.cycles.samples = a.samples; S.cycles.use_denoising = True
S.view_settings.view_transform = 'AgX'
try: S.view_settings.look = 'AgX - Punchy'
except Exception: pass
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'

if a.what == 'earth':
    R = 100
    # earth surface: noise-driven ocean/land/ice
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=R, location=(0, 0, 0)); e = C.active_object; smooth(e)
    m = bpy.data.materials.new('earth'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.6
    n.inputs['Detail'].default_value = 12; n.inputs['Roughness'].default_value = 0.62
    nt.links.new(tc.outputs['Normal'], n.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].position = 0.50; el[0].color = (*srgb('#0B3D7A'), 1); el[1].position = 0.56; el[1].color = (*srgb('#3C6B2E'), 1)
    e2 = el.new(0.53); e2.color = (*srgb('#C9B47A'), 1); e3 = el.new(0.64); e3.color = (*srgb('#7A6A45'), 1)
    nt.links.new(n.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    rr = nt.nodes.new('ShaderNodeMapRange'); rr.inputs[1].default_value = 0.5; rr.inputs[2].default_value = 0.53
    rr.inputs[3].default_value = 0.12; rr.inputs[4].default_value = 0.8
    nt.links.new(n.outputs['Fac'], rr.inputs[0]); nt.links.new(rr.outputs[0], b.inputs['Roughness'])
    e.data.materials.append(m)
    # clouds
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=R * 1.006); cl = C.active_object; smooth(cl)
    m = bpy.data.materials.new('cloud'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 4
    n.inputs['Detail'].default_value = 10; nt.links.new(tc.outputs['Normal'], n.inputs['Vector'])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 0.52; mr.inputs[2].default_value = 0.7
    nt.links.new(n.outputs['Fac'], mr.inputs[0]); nt.links.new(mr.outputs[0], b.inputs['Alpha'])
    setin(b, ['Base Color'], (1, 1, 1, 1)); setin(b, ['Roughness'], 0.9)
    cl.data.materials.append(m)
    # atmosphere glow shell
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=64, radius=R * 1.035); at = C.active_object; smooth(at)
    m = bpy.data.materials.new('atm'); m.use_nodes = True; nt = m.node_tree; out = nt.nodes['Material Output']
    nt.nodes.remove(nt.nodes['Principled BSDF'])
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = 0.25
    pw = nt.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.5
    nt.links.new(lw.outputs['Facing'], pw.inputs[0])
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (*srgb('#4FA8FF'), 1); em.inputs[1].default_value = 3.0
    tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mx = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(pw.outputs[0], mx.inputs[0]); nt.links.new(tr.outputs[0], mx.inputs[1]); nt.links.new(em.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs[0]); at.data.materials.append(m)
    at.visible_shadow = False
    # stars
    random.seed(4)
    sm = pmat('star', '#FFFFFF', emis='#FFFFFF', estr=30)
    for i in range(500):
        th = random.uniform(0, 2 * math.pi); ph = random.uniform(-0.2, 1.2)
        r = 1500
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=random.uniform(0.6, 2.2),
            location=(r * math.cos(ph) * math.cos(th), r * math.cos(ph) * math.sin(th), r * math.sin(ph)))
        C.active_object.data.materials.append(sm)
    sun((62, 0, 40), 4.0)
    # camera low over the limb, earth fills lower part
    camera((0, -165, 62), (0, 0, 88), 32)

elif a.what == 'iss':
    S.render.film_transparent = True
    sun((55, 0, 35), 4.5)
    w.node_tree.nodes['Background'].inputs[0].default_value = (*srgb('#1A2A4A'), 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
    metal = pmat('m', '#D8DCE2', rough=0.3, metal=0.9); white = pmat('w', '#F2F2EE', rough=0.45, coat=0.2)
    solar = pmat('sol', '#2A55B0', rough=0.15, metal=0.4, coat=1.0); gold = pmat('g', '#D9A441', rough=0.25, metal=1.0)
    rad = pmat('rad', '#F7F7F5', rough=0.6)
    def box(loc, sc, m, bevel=0.05):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = C.active_object; o.scale = sc
        bm = o.modifiers.new('b', 'BEVEL'); bm.width = bevel; bm.segments = 3
        o.data.materials.append(m); return o
    def cyl(loc, r, d, m, rot=(0, math.radians(90), 0)):
        bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=r, depth=d, location=loc, rotation=rot); o = C.active_object
        o.data.materials.append(m); smooth(o); return o
    box((0, 0, 0), (22, 0.6, 0.6), metal, 0.1)  # main truss
    for x in (-3, 0, 3):
        cyl((x * 0.0, -1.4 + x, 0), 1.0, 4.2, white, rot=(math.radians(90), 0, 0))  # modules along y
    cyl((0, 3.8, 0), 1.0, 3.5, white, rot=(math.radians(90), 0, 0)); cyl((0, -5, 0), 0.9, 3.2, gold, rot=(math.radians(90), 0, 0))
    for sx in (-1, 1):
        for k in (0, 1):
            x = sx * (7 + k * 4.2)
            for sy in (-1, 1):
                pnl = box((x, sy * 4.6, 0), (3.4, 7.2, 0.06), solar, 0.02)
                # cell grid lines
                for j in range(6):
                    box((x, sy * 4.6 - 3.3 + j * 1.32, 0.04), (3.42, 0.05, 0.02), metal, 0)
            box((x, 0, 0), (0.3, 1.6, 0.3), metal, 0.05)
        box((sx * 4.8, 0, -1.6), (1.8, 0.05, 2.6), rad, 0.02)
    camera((24, -44, 20), (0, 0, 0), 50)

S.render.filepath = a.out
bpy.ops.render.render(write_still=True)
print('WROTE', a.out)
