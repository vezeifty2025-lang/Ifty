"""Earth/Moon What-If plates (2026-12-13): python earthmoon.py -- --what pole|coast|moon|nightland|beach --out x.png [--samples N] [--res WxH] [--variant v]"""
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

if a.what == 'pole':
    # arctic ice field, low sun, pastel sky; a lone flag pole marks 90N
    sky('#CFE6FF', '#8EC2F2', '#1C4E9A', 1.0)
    ice = pmat('ice', '#E8F3FF', rough=0.25)
    ground(400, ice, 'CLOUDS', 8, 3, 6)
    for i in range(26):  # pressure ridges / ice blocks
        x = random.uniform(-80, 80); y = random.uniform(10, 160)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=random.uniform(1.5, 5), location=(x, y, 0))
        o = C.active_object; o.scale = (random.uniform(1, 2.5), random.uniform(0.6, 1.2), random.uniform(0.4, 1.0))
        o.rotation_euler = (0, 0, random.uniform(0, 3)); displace(o, 'VORONOI', 0.8, 0.6)
        o.data.materials.append(pmat('blk', '#BFE0FF', rough=0.15, trans=0.3, ior=1.31))
    pole = pmat('pole', '#D9D9D9', rough=0.3, metal=0.9)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.12, depth=7, location=(0, 18, 3.5)); C.active_object.data.materials.append(pole)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0.72, 18, 6.2)); f = C.active_object; f.scale = (1.2, 0.8, 1); f.rotation_euler = (math.radians(90), 0, 0)
    f.data.materials.append(pmat('flag', '#FF3B3B', rough=0.6))
    sun((82, 0, 25), 4.0, '#FFE2B8', 1.5)
    camera((0, -8, 3.2), (0, 30, 3.5), 30)

elif a.what == 'coast':
    # equator coastline at bright noon: turquoise sea, white towers on shore, palms
    sky('#FFFFFF', '#9FD6FF', '#1E6FD8', 1.2)
    sea = pmat('sea', '#0BA5B8', rough=0.05, trans=0.6, ior=1.33)
    bpy.ops.mesh.primitive_plane_add(size=900, location=(0, 0, 0)); s = C.active_object
    displace(s, 'CLOUDS', 3, 0.5, 5); smooth(s); s.data.materials.append(sea)
    sand = pmat('sand', '#E9D3A1', rough=0.8)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 120, 0)); land = C.active_object; land.scale = (500, 160, 3)
    land.data.materials.append(sand)
    tower = pmat('tower', '#EDEFF2', rough=0.35, metal=0.2)
    glass = pmat('glass', '#5AA9E6', rough=0.08, metal=0.6)
    for i in range(-16, 17):
        for j in range(3):
            if random.random() < 0.25: continue
            h = random.uniform(10, 45) * (1.6 if abs(i) < 4 else 1)
            bpy.ops.mesh.primitive_cube_add(size=1, location=(i * 12 + random.uniform(-2, 2), 60 + j * 14, h / 2))
            c = C.active_object; c.scale = (8, 8, h); c.data.materials.append(tower if random.random() < 0.5 else glass)
    leaf = pmat('leaf', '#2E8B3A', rough=0.6); trunk = pmat('trunk', '#7A5A3A', rough=0.8)
    for i in range(-20, 21, 2):
        x = i * 6 + random.uniform(-1, 1)
        bpy.ops.mesh.primitive_cylinder_add(radius=0.35, depth=9, location=(x, 47, 4.5)); C.active_object.data.materials.append(trunk)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=2.6, location=(x, 47, 9.5)); l = C.active_object; l.scale = (1.4, 1.4, 0.5); l.data.materials.append(leaf)
    sun((35, 0, 150), 5.0, '#FFF6E5', 0.8)
    camera((0, -40, 14), (0, 60, 14), 26)

elif a.what == 'moon':
    # the Moon close up, hard sunlight, black sky with stars
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.0003, 0.0004, 0.001, 1)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=256, ring_count=128, radius=10); o = C.active_object
    displace(o, 'VORONOI', 1.2, 0.1); displace(o, 'CLOUDS', 0.3, 0.05); smooth(o)
    m = bpy.data.materials.new('moon'); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 0.7; n.inputs['Detail'].default_value = 6
    nt.links.new(tc.outputs['Object'], n.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].position = 0.44; el[0].color = (*srgb('#55555B'), 1); el[1].position = 0.58; el[1].color = (*srgb('#BDBAB3'), 1)
    nt.links.new(n.outputs['Fac'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], b.inputs['Base Color'])
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.5
    n2 = nt.nodes.new('ShaderNodeTexVoronoi'); n2.inputs['Scale'].default_value = 14; nt.links.new(tc.outputs['Object'], n2.inputs['Vector'])
    nt.links.new(n2.outputs['Distance'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], b.inputs['Normal'])
    setin(b, ['Roughness'], 0.95); o.data.materials.append(m)
    stars(500, 1500, -1.2)
    sun((0, 72, 15), 6.0, '#FFF7EC', 0.5)
    camera((0, -42, 3), (0, 0, 0), 45)

elif a.what == 'nightland':
    # countryside at night: hills, lone tree, lake; variant 'moon' adds moonlight + Moon in sky, else pitch dark stars only
    lit = a.variant == 'moon'
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (*srgb('#0A1530' if lit else '#02040A'), 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = 1.0 if lit else 0.4
    grass = pmat('grass', '#2C4A2A', rough=0.9)
    g = ground(600, grass, 'CLOUDS', 25, 9, 6)
    bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 70, 1.2)); lake = C.active_object; lake.scale = (2.2, 0.6, 1)
    lake.data.materials.append(pmat('lake', '#0A1A2A', rough=0.03, metal=0.6))
    trunk = pmat('tr', '#2A1E16', rough=0.9); leaf = pmat('lf', '#1E3A22', rough=0.8)
    for (x, y) in [(-22, 40), (25, 55), (-60, 90), (48, 95)]:
        bpy.ops.mesh.primitive_cylinder_add(radius=0.6, depth=10, location=(x, y, 5)); C.active_object.data.materials.append(trunk)
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=6, location=(x, y, 12)); l = C.active_object; displace(l, 'CLOUDS', 1.5, 1.5); l.data.materials.append(leaf)
    stars(700 if not lit else 250, 1400, 0.02)
    if lit:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=38, location=(-180, 900, 330))
        C.active_object.data.materials.append(pmat('mn', '#F3EFE4', emis='#F3EFE4', estr=6))
        sun((65, 0, 200), 2.2, '#BFD4FF', 1.0)
    else:
        sun((65, 0, 200), 0.012, '#6A7AA0', 1.0)
    camera((0, -20, 9), (0, 80, 14), 24)

elif a.what == 'beach':
    # tidal beach at dusk with rocks pools; variant 'low' = water pulled far back
    sky('#FFB07A', '#C86A9A', '#2A2A6A', 1.0)
    sand = pmat('sand', '#C9A57A', rough=0.7)
    g = ground(500, sand, 'CLOUDS', 10, 0.8, 6); g.rotation_euler = (math.radians(-2.2), 0, 0)
    low = a.variant == 'low'
    bpy.ops.mesh.primitive_plane_add(size=900, location=(0, 450, -1.2 if low else 0.9)); s = C.active_object
    displace(s, 'CLOUDS', 2, 0.25, 5); smooth(s); s.data.materials.append(pmat('sea', '#0E7A96', rough=0.2, emis='#0E6E8C', estr=0.4))
    rock = pmat('rock', '#3A332E', rough=0.8)
    for i in range(18):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=random.uniform(0.8, 2.6), location=(random.uniform(-30, 30), random.uniform(5, 60), 0))
        o = C.active_object; o.scale = (1.4, 1, 0.6); displace(o, 'VORONOI', 0.7, 0.5); o.data.materials.append(rock)
    crab = pmat('crab', '#E2442A', rough=0.4)
    for (x, y) in [(-4, 9), (5, 14), (1, 22)]:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.45, location=(x, y, 0.3)); c = C.active_object; c.scale = (1.4, 1, 0.5); c.data.materials.append(crab)
    sun((86, 0, 180), 3.5, '#FF9A5A', 2)
    camera((0, -6, 3.2), (0, 60, 0.5), 28)

bpy.ops.render.render(write_still=False)
bpy.data.images['Render Result'].save_render(a.out)
print('WROTE', a.out)
