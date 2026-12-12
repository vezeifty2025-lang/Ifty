"""What-If plates (2026-12-12): python whatif.py -- --what gut|stomach|rock|city|crater --out x.png [--samples N]"""
import bpy, sys, math, argparse, random
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
p = argparse.ArgumentParser(); p.add_argument('--what', default='gut'); p.add_argument('--out', default='/tmp/x.png')
p.add_argument('--samples', type=int, default=32); p.add_argument('--res', default='1920x1080'); p.add_argument('--variant', default='')
a = p.parse_args(argv)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]
def setin(n, names, v):
    for k in names:
        if k in n.inputs: n.inputs[k].default_value = v; return
def pmat(name, hexc, rough=0.4, metal=0.0, coat=0.0, emis=None, estr=0, sss=0.0, sssr=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    setin(b, ['Base Color'], (*srgb(hexc), 1)); setin(b, ['Roughness'], rough); setin(b, ['Metallic'], metal)
    setin(b, ['Coat Weight'], coat)
    if sss: setin(b, ['Subsurface Weight'], sss); setin(b, ['Subsurface Radius'], sssr or (1.0, 0.25, 0.15)); setin(b, ['Subsurface Scale'], 0.3)
    if emis: setin(b, ['Emission Color'], (*srgb(emis), 1)); setin(b, ['Emission Strength'], estr)
    return m
def smooth(o, sub=0):
    if sub:
        s = o.modifiers.new('s', 'SUBSURF'); s.levels = sub; s.render_levels = sub
    for f in o.data.polygons: f.use_smooth = True
def empty(loc):
    e = bpy.data.objects.new('e', None); e.location = loc; C.collection.objects.link(e); return e
def camera(loc, tgt, lens, dof=None, fstop=2.8):
    cd = bpy.data.cameras.new('c'); cd.lens = lens; cd.clip_end = 5000
    if dof is not None:
        cd.dof.use_dof = True; cd.dof.focus_distance = dof; cd.dof.aperture_fstop = fstop
    cam = bpy.data.objects.new('c', cd); cam.location = loc; C.collection.objects.link(cam); S.camera = cam
    c = cam.constraints.new('TRACK_TO'); c.target = empty(tgt); c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
def sun(rot, power, col='#FFF4E0', ang=0.6):
    d = bpy.data.lights.new('sun', 'SUN'); d.energy = power; d.color = srgb(col); d.angle = math.radians(ang)
    o = bpy.data.objects.new('sun', d); o.rotation_euler = [math.radians(x) for x in rot]; C.collection.objects.link(o)
def point(loc, power, col, r=0.5, kind='POINT'):
    d = bpy.data.lights.new('pt', kind); d.energy = power; d.color = srgb(col)
    if kind == 'POINT': d.shadow_soft_size = r
    else: d.size = r
    o = bpy.data.objects.new('pt', d); o.location = loc; C.collection.objects.link(o); return o
def displace(o, tex='VORONOI', scale=1.0, strength=0.3, sub=0, coords='LOCAL', noise=None):
    t = bpy.data.textures.new('t', tex)
    if tex == 'VORONOI': t.noise_scale = scale
    else: t.noise_scale = scale
    if noise: t.noise_basis = noise
    m = o.modifiers.new('d', 'DISPLACE'); m.texture = t; m.strength = strength; m.texture_coords = coords
    return m

w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.0005, 0.0008, 0.002, 1)
rx, ry = map(int, a.res.split('x'))
S.render.resolution_x = rx; S.render.resolution_y = ry
S.render.engine = 'CYCLES'; S.cycles.samples = a.samples; S.cycles.use_denoising = True
S.cycles.max_bounces = 4; S.cycles.caustics_reflective = False; S.cycles.caustics_refractive = False; S.cycles.diffuse_bounces = 2; S.cycles.glossy_bounces = 2; S.cycles.transmission_bounces = 2
S.view_settings.view_transform = 'AgX'
try: S.view_settings.look = 'AgX - Punchy'
except Exception: pass
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'
random.seed(7)

if a.what == 'gut':
    # inside the stomach: wet pink folded cave (rugae) with a glowing acid pool
    burn = a.variant == 'burn'
    bpy.ops.mesh.primitive_uv_sphere_add(segments=160, ring_count=90, radius=10); o = C.active_object
    o.scale = (1.6, 1.0, 0.8)
    # rugae: stretched noise displacement
    t = bpy.data.textures.new('rug', 'STUCCI'); t.noise_scale = 0.55; t.turbulence = 6
    dm = o.modifiers.new('d', 'DISPLACE'); dm.texture = t; dm.strength = 1.1
    t2 = bpy.data.textures.new('rug2', 'CLOUDS'); t2.noise_scale = 1.6
    dm2 = o.modifiers.new('d2', 'DISPLACE'); dm2.texture = t2; dm2.strength = 0.8
    smooth(o, 1)
    m = bpy.data.materials.new('wall'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 0.4; n.inputs['Detail'].default_value = 8
    nt.links.new(tc.outputs['Object'], n.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    if burn:
        el[0].color = (*srgb('#3A0608'), 1); el[1].color = (*srgb('#B3261E'), 1)
    else:
        el[0].color = (*srgb('#9C2F45'), 1); el[1].color = (*srgb('#F08BA0'), 1)
    nt.links.new(n.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    setin(b, ['Roughness'], 0.18); setin(b, ['Coat Weight'], 0.9); setin(b, ['Coat Roughness'], 0.05)
    setin(b, ['Subsurface Weight'], 0.35); setin(b, ['Subsurface Radius'], (1.0, 0.3, 0.2)); setin(b, ['Subsurface Scale'], 0.4)
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.35
    n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 9; n2.inputs['Detail'].default_value = 10
    nt.links.new(tc.outputs['Object'], n2.inputs['Vector']); nt.links.new(n2.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs[0], b.inputs['Normal'])
    o.data.materials.append(m)
    # acid pool
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -5.4)); pool = C.active_object
    wv = bpy.data.textures.new('wv', 'CLOUDS'); wv.noise_scale = 0.8
    pool.modifiers.new('sub', 'SUBSURF').levels = 5; pool.modifiers['sub'].render_levels = 5; pool.modifiers['sub'].subdivision_type = 'SIMPLE'
    dmp = pool.modifiers.new('d', 'DISPLACE'); dmp.texture = wv; dmp.strength = 0.25
    acid = pmat('acid', '#2A5A12' if not burn else '#8A2A06', rough=0.05, emis='#7CFF2A' if not burn else '#FF7A1A', estr=0.15 if not burn else 0.5)
    pass
    pool.data.materials.append(acid); smooth(pool)
    # bubbles
    bm = pmat('bub', '#D8FF9A' if not burn else '#FFD27A', rough=0.02, emis='#B6FF5A' if not burn else '#FF9A3D', estr=4)
    for i in range(46):
        x = random.uniform(-9, 9); y = random.uniform(-4, 4); r = random.uniform(0.05, 0.28)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=r, location=(x, y, -4.4 + random.uniform(0, 2.5 if burn else 1.6)))
        C.active_object.data.materials.append(bm); smooth(C.active_object)
    point((0, 0, -3.6), 250 if not burn else 600, '#B8FF6A' if not burn else '#FF8A3D', 2.5)
    point((-8, 2, 3), 1400, '#FFD6E0' if not burn else '#FF4A3A', 2.0)
    point((9, -2, 2), 700, '#7FE6FF' if not burn else '#FF2A2A', 1.5)
    camera((-12.0, -3.0, 0.4), (6, 1.0, -2.2), 20, dof=9, fstop=4)

elif a.what == 'stomach':
    # hero organ: J-shaped stomach floating in a dark bio-lab, rim lights (RGBA)
    S.render.film_transparent = True
    cu = bpy.data.curves.new('st', 'CURVE'); cu.dimensions = '3D'; sp = cu.splines.new('BEZIER')
    pts = [(-1.2, 0, 3.4), (-1.6, 0, 1.4), (-0.6, 0, -1.2), (1.6, 0, -1.6), (2.8, 0, -0.4)]
    rad = [0.45, 1.35, 1.75, 1.15, 0.5]
    sp.bezier_points.add(len(pts) - 1)
    for bp, pt, r in zip(sp.bezier_points, pts, rad):
        bp.co = pt; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = r
    cu.bevel_depth = 1.0; cu.bevel_resolution = 10; cu.resolution_u = 24; cu.use_fill_caps = True
    o = bpy.data.objects.new('stomach', cu); C.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target='MESH')
    o = C.active_object; smooth(o, 1)
    t = bpy.data.textures.new('w', 'CLOUDS'); t.noise_scale = 0.35
    d = o.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = 0.12
    o.data.materials.append(pmat('st', '#E86A86', rough=0.25, coat=0.8, sss=0.5, sssr=(1.0, 0.35, 0.25)))
    # esophagus + duodenum tubes
    for (p0, p1, r) in [((-1.2, 0, 3.3), (-1.0, 0, 5.4), 0.38), ((2.7, 0, -0.4), (3.6, 0, 0.6), 0.42)]:
        mid = [(p0[i] + p1[i]) / 2 for i in range(3)]; L = math.dist(p0, p1)
        bpy.ops.mesh.primitive_cylinder_add(vertices=40, radius=r, depth=L, location=mid)
        c = C.active_object; dx, dz = p1[0] - p0[0], p1[2] - p0[2]; c.rotation_euler = (0, math.atan2(dx, dz), 0)
        c.data.materials.append(pmat('tube', '#D9607A', rough=0.3, coat=0.6, sss=0.4)); smooth(c)
    sun((50, 0, -30), 2.2, '#FFE6EE')
    point((5, -4, 3), 900, '#45F0FF', 1.0)
    point((-5, -3, -2), 800, '#B6FF5A', 1.0)
    point((0, 6, 2), 1200, '#FF5A8A', 2.0)
    camera((0.4, -17, 0.9), (0.7, 0, 1.0), 45)

elif a.what == 'rock':
    # asteroid (RGBA), harsh sun
    S.render.film_transparent = True
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=7, radius=2); o = C.active_object
    o.scale = (1.25, 1.0, 0.9)
    displace(o, 'VORONOI', 0.9, 0.45); displace(o, 'CLOUDS', 0.5, 0.35); displace(o, 'CLOUDS', 0.12, 0.08)
    smooth(o)
    m = bpy.data.materials.new('r'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 3; n.inputs['Detail'].default_value = 12
    nt.links.new(tc.outputs['Object'], n.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].color = (*srgb('#2B2622'), 1); el[1].color = (*srgb('#8A7A68'), 1)
    nt.links.new(n.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    setin(b, ['Roughness'], 0.85)
    if a.variant == 'hot':
        lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = 0.35
        setin(b, ['Emission Color'], (*srgb('#FF6A1A'), 1)); nt.links.new(lw.outputs['Fresnel'], b.inputs['Emission Strength'])
    o.data.materials.append(m)
    o.rotation_euler = (0.4, 0.3, 0.8)
    sun((40, -20, 60), 6.0, '#FFF1DD', 0.3)
    point((-4, 3, -1), 300, '#3A6BFF', 2)
    camera((0, -9.5, 0), (0, 0, 0), 50)

elif a.what == 'city':
    # night city from a high angle, dusk sky, warm windows
    bg.inputs[0].default_value = (*srgb('#0B1430'), 1); bg.inputs[1].default_value = 0.35
    bpy.ops.mesh.primitive_plane_add(size=600, location=(0, 0, 0)); g = C.active_object
    g.data.materials.append(pmat('g', '#0A0C12', rough=0.6))
    win = bpy.data.materials.new('bld'); win.use_nodes = True; nt = win.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeNewGeometry'); br = nt.nodes.new('ShaderNodeTexBrick')
    br.inputs['Scale'].default_value = 0.9; br.inputs['Mortar Size'].default_value = 0.12; br.inputs['Bias'].default_value = -0.55
    br.inputs['Brick Width'].default_value = 0.6; br.inputs['Row Height'].default_value = 0.35
    br.inputs['Color1'].default_value = (1, 0.75, 0.4, 1); br.inputs['Color2'].default_value = (0, 0, 0, 1)
    br.inputs['Mortar'].default_value = (0, 0, 0, 1)
    sxz = nt.nodes.new('ShaderNodeVectorMath'); sxz.operation = 'ADD'; sep0 = nt.nodes.new('ShaderNodeSeparateXYZ'); cmb = nt.nodes.new('ShaderNodeCombineXYZ')
    nt.links.new(tc.outputs['Position'], sep0.inputs[0]); adx = nt.nodes.new('ShaderNodeMath'); adx.operation = 'ADD'
    nt.links.new(sep0.outputs['X'], adx.inputs[0]); nt.links.new(sep0.outputs['Y'], adx.inputs[1])
    nt.links.new(adx.outputs[0], cmb.inputs['X']); nt.links.new(sep0.outputs['Z'], cmb.inputs['Y'])
    nt.links.new(cmb.outputs[0], br.inputs['Vector'])
    br.offset = 0; br.squash = 1
    setin(b, ['Base Color'], (*srgb('#0C1018'), 1)); setin(b, ['Roughness'], 0.3); setin(b, ['Metallic'], 0.5)
    setin(b, ['Emission Color'], (*srgb('#FFC46B'), 1))
    ck = nt.nodes.new('ShaderNodeTexChecker'); ck.inputs['Scale'].default_value = 1.0
    ck.inputs['Color1'].default_value = (1, 1, 1, 1); ck.inputs['Color2'].default_value = (0, 0, 0, 1)
    sc = nt.nodes.new('ShaderNodeVectorMath'); sc.operation = 'MULTIPLY'; sc.inputs[1].default_value = (3.2, 1.0, 3.6)
    nt.links.new(cmb.outputs[0], sc.inputs[0]); nt.links.new(sc.outputs[0], ck.inputs['Vector'])
    sn = nt.nodes.new('ShaderNodeVectorMath'); sn.operation = 'FLOOR'; nt.links.new(sc.outputs[0], sn.inputs[0])
    wn = nt.nodes.new('ShaderNodeTexWhiteNoise'); wn.noise_dimensions = '3D'; nt.links.new(sn.outputs[0], wn.inputs['Vector'])
    gt = nt.nodes.new('ShaderNodeMath'); gt.operation = 'GREATER_THAN'; gt.inputs[1].default_value = 0.78; nt.links.new(wn.outputs['Value'], gt.inputs[0])
    bw = nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(ck.outputs['Color'], bw.inputs[0])
    m1 = nt.nodes.new('ShaderNodeMath'); m1.operation = 'MULTIPLY'; nt.links.new(bw.outputs[0], m1.inputs[0]); nt.links.new(gt.outputs[0], m1.inputs[1])
    em = nt.nodes.new('ShaderNodeMath'); em.operation = 'MULTIPLY'; em.inputs[1].default_value = 6.0
    sepn = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Normal'], sepn.inputs[0])
    ab = nt.nodes.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; nt.links.new(sepn.outputs['Z'], ab.inputs[0])
    inv = nt.nodes.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'; inv.inputs[0].default_value = 1.0; nt.links.new(ab.outputs[0], inv.inputs[1])
    m2 = nt.nodes.new('ShaderNodeMath'); m2.operation = 'MULTIPLY'; nt.links.new(m1.outputs[0], m2.inputs[0]); nt.links.new(inv.outputs[0], m2.inputs[1])
    nt.links.new(m2.outputs[0], em.inputs[0])
    nt.links.new(em.outputs[0], b.inputs['Emission Strength'])
    for i in range(-14, 15):
        for j in range(-6, 22):
            if random.random() < 0.18: continue
            x = i * 9 + random.uniform(-1, 1); y = j * 9 + random.uniform(-1, 1)
            dist = math.hypot(x, y - 60)
            h = random.uniform(6, 22) * (1.8 if dist < 40 else 1.0) * (2.2 if random.random() < 0.06 else 1)
            wd = random.uniform(4, 7)
            bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, h / 2)); c = C.active_object; c.scale = (wd, wd, h)
            c.data.materials.append(win)
    # street lights grid
    sl = pmat('sl', '#FFB35A', emis='#FFB35A', estr=3)
    for i in range(-14, 15):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(i * 9 + 4.5, 70, 0.1)); s = C.active_object; s.scale = (0.4, 260, 0.1); s.data.materials.append(sl)
    for j in range(-6, 22):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, j * 9 + 4.5, 0.1)); s = C.active_object; s.scale = (270, 0.4, 0.1); s.data.materials.append(sl)
    # sky gradient dome
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=900); sky = C.active_object; smooth(sky)
    sm = bpy.data.materials.new('sky'); sm.use_nodes = True; nt = sm.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF'])
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].position = 0.5; el[0].color = (*srgb('#FF7A3A'), 1); el[1].position = 0.62; el[1].color = (*srgb('#0B1430'), 1)
    e2 = el.new(0.54); e2.color = (*srgb('#7A2A6A'), 1)
    nt.links.new(sep.outputs['Z'], ramp.inputs[0])
    emn = nt.nodes.new('ShaderNodeEmission'); emn.inputs[1].default_value = 1.0; nt.links.new(ramp.outputs[0], emn.inputs[0])
    nt.links.new(emn.outputs[0], nt.nodes['Material Output'].inputs[0]); sky.data.materials.append(sm)
    S.render.film_transparent = False
    S.cycles.max_bounces = 4
    camera((0, -95, 70), (0, 80, 8), 28)

elif a.what == 'crater':
    # impact crater: dark ground, glowing molten ring, ash haze
    bg.inputs[0].default_value = (*srgb('#2A0E06'), 1); bg.inputs[1].default_value = 0.6
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=400, y_subdivisions=400, size=200); o = C.active_object
    import bmesh
    me = o.data
    for v in me.vertices:
        r = math.hypot(v.co.x, v.co.y)
        bowl = -14 * max(0, 1 - (r / 45) ** 2)
        rim = 7 * math.exp(-((r - 46) / 7) ** 2)
        v.co.z = bowl + rim
    displace(o, 'CLOUDS', 3.5, 2.0); displace(o, 'VORONOI', 1.2, 0.7)
    smooth(o)
    m = bpy.data.materials.new('gr'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 0.08; n.inputs['Detail'].default_value = 12
    nt.links.new(tc.outputs['Object'], n.inputs['Vector'])
    gv = nt.nodes.new('ShaderNodeVectorMath'); gv.operation = 'LENGTH'; nt.links.new(tc.outputs['Object'], gv.inputs[0])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 30; mr.inputs[2].default_value = 52
    nt.links.new(gv.outputs['Value'], mr.inputs[0])
    lava = nt.nodes.new('ShaderNodeMath'); lava.operation = 'GREATER_THAN'; lava.inputs[1].default_value = 0.62
    nt.links.new(n.outputs['Fac'], lava.inputs[0])
    inner = nt.nodes.new('ShaderNodeMath'); inner.operation = 'SUBTRACT'; inner.inputs[0].default_value = 1.0
    nt.links.new(mr.outputs[0], inner.inputs[1])
    mul = nt.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; nt.links.new(lava.outputs[0], mul.inputs[0]); nt.links.new(inner.outputs[0], mul.inputs[1])
    mul2 = nt.nodes.new('ShaderNodeMath'); mul2.operation = 'MULTIPLY'; mul2.inputs[1].default_value = 14; nt.links.new(mul.outputs[0], mul2.inputs[0])
    setin(b, ['Base Color'], (*srgb('#5A4636'), 1)); setin(b, ['Roughness'], 0.9)
    setin(b, ['Emission Color'], (*srgb('#FF5A12'), 1)); nt.links.new(mul2.outputs[0], b.inputs['Emission Strength'])
    o.data.materials.append(m)
    # volumetric haze
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 10)); v = C.active_object; v.scale = (220, 220, 40)
    vm = bpy.data.materials.new('vol'); vm.use_nodes = True; nt = vm.node_tree; nt.nodes.remove(nt.nodes['Principled BSDF'])
    pv = nt.nodes.new('ShaderNodeVolumePrincipled'); pv.inputs['Density'].default_value = 0.0035; pv.inputs['Color'].default_value = (*srgb('#FFB08A'), 1)
    nt.links.new(pv.outputs[0], nt.nodes['Material Output'].inputs['Volume']); v.data.materials.append(vm)
    sun((62, 0, 150), 4.5, '#FFB07A', 2)
    point((0, 0, -4), 60000, '#FF4A0A', 20)
    S.cycles.volume_bounces = 0
    camera((0, -100, 40), (0, 0, -8), 26)

S.render.filepath = a.out
bpy.ops.render.render(write_still=True)
print('WROTE', a.out)
