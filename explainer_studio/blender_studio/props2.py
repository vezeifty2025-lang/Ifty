"""Day-3 plates: python props2.py -- --what shaft|car|governor|storm|jet --out x.png [--samples N]"""
import bpy, sys, math, argparse, random
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
p = argparse.ArgumentParser(); p.add_argument('--what'); p.add_argument('--out'); p.add_argument('--samples', type=int, default=40)
p.add_argument('--res', default='1920x1080')
a = p.parse_args(argv)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context
R = math.radians

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]
def setin(n, names, v):
    for k in names:
        if k in n.inputs: n.inputs[k].default_value = v; return
def pmat(name, hexc, rough=0.4, metal=0.0, coat=0.0, emis=None, estr=0, aniso=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    setin(b, ['Base Color'], (*srgb(hexc), 1)); setin(b, ['Roughness'], rough); setin(b, ['Metallic'], metal)
    setin(b, ['Coat Weight'], coat); setin(b, ['Anisotropic'], aniso)
    if emis: setin(b, ['Emission Color'], (*srgb(emis), 1)); setin(b, ['Emission Strength'], estr)
    return m
def noisy(name, hexa, hexb, scale=6, rough=0.8, metal=0.0, bump=0.3):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 10
    r = nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = (*srgb(hexa), 1); r.color_ramp.elements[1].color = (*srgb(hexb), 1)
    nt.links.new(n.outputs['Fac'], r.inputs[0]); nt.links.new(r.outputs[0], b.inputs['Base Color'])
    bm = nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = bump
    nt.links.new(n.outputs['Fac'], bm.inputs['Height']); nt.links.new(bm.outputs['Normal'], b.inputs['Normal'])
    setin(b, ['Roughness'], rough); setin(b, ['Metallic'], metal)
    return m
def smooth(o, sub=0):
    if sub:
        s = o.modifiers.new('s', 'SUBSURF'); s.levels = sub; s.render_levels = sub
    for f in o.data.polygons: f.use_smooth = True
def box(loc, sc, m, bevel=0.02, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = C.active_object; o.scale = sc
    if bevel:
        bm = o.modifiers.new('b', 'BEVEL'); bm.width = bevel; bm.segments = 3
    o.data.materials.append(m); return o
def cyl(loc, r, d, m, rot=(0, 0, 0), v=40):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=d, location=loc, rotation=rot); o = C.active_object
    o.data.materials.append(m); smooth(o); return o
def empty(loc):
    e = bpy.data.objects.new('e', None); e.location = loc; C.collection.objects.link(e); return e
def camera(loc, tgt, lens, dof=None, fstop=2.8):
    cd = bpy.data.cameras.new('c'); cd.lens = lens; cd.clip_end = 5000
    cam = bpy.data.objects.new('c', cd); cam.location = loc; C.collection.objects.link(cam); S.camera = cam
    t = empty(tgt); c = cam.constraints.new('TRACK_TO'); c.target = t; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
    if dof is not None:
        cd.dof.use_dof = True; cd.dof.focus_distance = dof; cd.dof.aperture_fstop = fstop
def light(kind, loc, power, col='#FFFFFF', size=1.0, rot=None, tgt=None):
    d = bpy.data.lights.new(kind, kind); d.energy = power; d.color = srgb(col)
    if kind == 'AREA': d.size = size
    if kind in ('POINT', 'SPOT'): d.shadow_soft_size = size
    o = bpy.data.objects.new(kind, d); o.location = loc; C.collection.objects.link(o)
    if rot: o.rotation_euler = [R(x) for x in rot]
    if tgt:
        c = o.constraints.new('TRACK_TO'); c.target = empty(tgt); c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
    return o

w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.002, 0.002, 0.003, 1); bg.inputs[1].default_value = 1
rx, ry = map(int, a.res.split('x')); S.render.resolution_x = rx; S.render.resolution_y = ry
S.render.engine = 'CYCLES'; S.cycles.samples = a.samples; S.cycles.use_denoising = True
S.cycles.max_bounces = 6
S.view_settings.view_transform = 'AgX'
try: S.view_settings.look = 'AgX - Punchy'
except Exception: pass
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'

steel = pmat('steel', '#B8BEC6', rough=0.28, metal=1.0, aniso=0.6)
dsteel = pmat('dsteel', '#4A5058', rough=0.35, metal=1.0)
rope = pmat('rope', '#8E949C', rough=0.45, metal=1.0)
amberL = pmat('amberL', '#FFB347', emis='#FFB347', estr=25)

def elevator_car(x=0, y=0, z=0, roof_detail=True):
    """car centered at (x,y,z) = floor center; 2.2w x 1.8d x 2.5h"""
    panel = pmat('panel', '#D5DAE2', rough=0.3, metal=0.55, aniso=0.6)
    frame = pmat('frame', '#2B2F36', rough=0.4, metal=0.8)
    box((x, y, z + 1.25), (2.2, 1.8, 2.5), panel, 0.03)
    # door seam + frame bands
    box((x, y - 0.905, z + 1.2), (0.02, 0.02, 2.2), frame, 0)
    box((x, y - 0.91, z + 1.2), (1.4, 0.02, 2.3), pmat('door', '#AEB4BC', rough=0.18, metal=1.0, aniso=0.9), 0.005)
    box((x, y, z + 2.55), (2.4, 2.0, 0.1), frame, 0.02)   # crosshead
    box((x, y, z - 0.05), (2.4, 2.0, 0.12), frame, 0.02)  # plank
    for sx in (-1, 1):
        box((x + sx * 1.2, y, z + 1.25), (0.12, 0.2, 2.7), frame, 0.01)  # stiles
        box((x + sx * 1.24, y, z - 0.05), (0.18, 0.34, 0.3), pmat('safety', '#E0A21A', rough=0.35, metal=0.6), 0.02)  # safety gear
    if roof_detail:
        for i in range(6):
            cyl((x - 0.25 + i * 0.1, y, z + 2.65), 0.06, 0.12, dsteel)
    # interior light strip
    box((x, y - 0.89, z + 2.35), (1.5, 0.02, 0.05), pmat('led', '#FFFFFF', emis='#FFF2D8', estr=8), 0)

if a.what == 'shaft':
    # looking DOWN a deep shaft: car far below, cables converge, amber work lights
    conc = noisy('conc', '#2A2C30', '#45474C', scale=3, rough=0.9, bump=0.5)
    H = 60
    for sx in (-1, 1):
        box((sx * 1.9, 0, -H / 2), (0.2, 3.6, H), conc, 0)
        box((0, sx * 1.6, -H / 2), (4.0, 0.2, H), conc, 0)
    for sx in (-1, 1):
        box((sx * 1.6, 0, -H / 2), (0.08, 0.16, H), steel, 0.005)   # guide rails
        box((sx * 1.66, 0, -H / 2), (0.05, 0.05, H), steel, 0.005)
    for k in range(14):
        z = -2 - k * 4.2
        for sx in (-1, 1):
            box((sx * 1.78, -1.2 if k % 2 else 1.2, z), (0.06, 0.25, 0.12), amberL, 0)
            light('POINT', (sx * 1.6, -1.2 if k % 2 else 1.2, z), 40, '#FFB347', 0.1)
    car_z = -34
    elevator_car(0, 0, car_z)
    for i in range(6):
        cyl((-0.25 + i * 0.1, 0, car_z + 2.7 + 17), 0.025, 34, rope, v=12)
    light('AREA', (0, 0, car_z + 6), 300, '#FFD9A8', 2.5, rot=(0, 0, 0))
    camera((0.3, -0.5, 1.5), (0, 0.15, -40), 22)
    bg.inputs[0].default_value = (0, 0, 0, 1)
elif a.what == 'car':
    S.render.film_transparent = True
    elevator_car(0, 0, 0)
    for i in range(6):
        cyl((-0.25 + i * 0.1, 0, 2.7 + 5), 0.025, 10, rope, v=12)
    for sx in (-1, 1):
        box((sx * 1.45, 0, 1.5), (0.08, 0.16, 12), steel, 0.005)
    light('AREA', (-4, -5, 5), 900, '#FFD9A8', 4, tgt=(0, 0, 1.2))
    light('AREA', (5, -2, 3), 350, '#9EC2FF', 3, tgt=(0, 0, 1.2))
    light('AREA', (2, 5, 4), 600, '#FF9A3D', 2, tgt=(0, 0, 1.2))
    bg.inputs[0].default_value = (*srgb('#5A6270'), 1); bg.inputs[1].default_value = 1.0
    camera((6.5, -11.5, 4.2), (0, 0, 1.9), 45)
elif a.what == 'governor':
    # governor sheave close-up in the machine room
    conc = noisy('conc', '#1E2024', '#33363B', scale=2, rough=0.9, bump=0.4)
    box((0, 3, 0), (30, 0.2, 20), conc, 0)
    box((0, 0, -1.2), (30, 20, 0.2), conc, 0)
    red = pmat('red', '#B7261F', rough=0.35, coat=0.6)
    cyl((0, 0, 1.2), 1.0, 0.18, steel, rot=(R(90), 0, 0), v=96)          # sheave
    bpy.ops.mesh.primitive_torus_add(major_radius=1.0, minor_radius=0.06, location=(0, 0, 1.2), rotation=(R(90), 0, 0))
    t = C.active_object; t.data.materials.append(rope); smooth(t)
    for k in range(5):
        ang = k * 2 * math.pi / 5
        box((math.cos(ang) * 0.5, -0.1, 1.2 + math.sin(ang) * 0.5), (0.9, 0.05, 0.08), red, 0.01, rot=(0, -ang, 0))
    cyl((0, -0.13, 1.2), 0.18, 0.12, dsteel, rot=(R(90), 0, 0))
    for sx in (-1, 1):   # flyweights
        box((sx * 0.55, -0.16, 1.2), (0.32, 0.08, 0.18), pmat('fw', '#E0A21A', rough=0.3, metal=0.7), 0.02)
    box((0, 0.2, 0.1), (0.5, 0.5, 2.0), dsteel, 0.02)   # stand
    box((0, 0, -0.95), (2.6, 1.2, 0.3), red, 0.03)       # base
    for sx in (-1, 1):
        cyl((sx * 1.0, 0, -6.0 + 1.2), 0.03, 12, rope, v=12)
    light('AREA', (-3, -4, 4), 500, '#FFD9A8', 3, tgt=(0, 0, 1.2))
    light('AREA', (3.5, -1, 2), 260, '#FF7A1A', 1.5, tgt=(0, 0, 1.2))
    light('SPOT', (2, 2.5, 4), 900, '#9EC2FF', 0.3, tgt=(0, 0, 1.2))
    camera((2.8, -5.6, 2.2), (0, 0, 1.0), 40, dof=6.2, fstop=2.8)
elif a.what == 'storm':
    # night storm: cloud deck below, towering cumulonimbus, violet glow inside
    bg.inputs[0].default_value = (*srgb('#0B0A1E'), 1); bg.inputs[1].default_value = 0.6
    cloud = bpy.data.materials.new('cloud'); cloud.use_nodes = True; b = cloud.node_tree.nodes['Principled BSDF']
    setin(b, ['Base Color'], (*srgb('#B9BED8'), 1)); setin(b, ['Roughness'], 1.0)
    setin(b, ['Subsurface Weight'], 0.4); setin(b, ['Subsurface Radius'], (1, 1, 1)); setin(b, ['Subsurface Scale'], 2.0)
    tex = bpy.data.textures.new('n', 'CLOUDS'); tex.noise_scale = 4.0; tex.noise_depth = 2
    random.seed(7)
    def puff(loc, r):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=r, location=loc); o = C.active_object
        d = o.modifiers.new('d', 'DISPLACE'); d.texture = tex; d.strength = r * 0.35; d.texture_coords = 'GLOBAL'
        o.data.materials.append(cloud); smooth(o); return o
    for i in range(55):   # deck
        x = random.uniform(-160, 160); y = random.uniform(20, 260); puff((x, y, random.uniform(-14, -8)), random.uniform(9, 18))
    for j in range(16):   # tower
        puff((random.uniform(-30, 10) + 60, 170 + random.uniform(-15, 15), j * 7 + random.uniform(-3, 3)), 22 - j * 0.7)
    for j in range(10):
        puff((random.uniform(-25, 25) - 90, 210 + random.uniform(-15, 15), j * 6), 18 - j * 0.8)
    light('SUN', (0, 0, 0), 3.2, '#AFC0FF', rot=(60, 0, -30))
    light('POINT', (55, 160, 40), 2.5e6, '#B48CFF', 15)
    light('POINT', (-85, 200, 25), 1.2e6, '#8FB8FF', 10)
    camera((0, -60, 12), (0, 120, 18), 28)
elif a.what == 'jet':
    S.render.film_transparent = True
    paint = pmat('paint', '#F3F5F8', rough=0.25, coat=0.8)
    belly = pmat('belly', '#1E4FA8', rough=0.3, coat=0.6)
    win = pmat('win', '#0A0F18', rough=0.05, coat=1.0)
    L = 30; Rf = 1.9
    fuse = bpy.data.materials.new('fuse'); fuse.use_nodes = True; nt = fuse.node_tree; b = nt.nodes['Principled BSDF']
    tcn = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tcn.outputs['Object'], sep.inputs[0])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].position = 0.0; el[0].color = (*srgb('#1E4FA8'), 1); el[1].position = 0.02; el[1].color = (*srgb('#F3F5F8'), 1)
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -0.75; mr.inputs[2].default_value = 1.2
    nt.links.new(sep.outputs['Z'], mr.inputs[0]); nt.links.new(mr.outputs[0], ramp.inputs[0])
    nt.links.new(ramp.outputs[0], b.inputs['Base Color']); setin(b, ['Roughness'], 0.25); setin(b, ['Coat Weight'], 0.8)
    def fz(o):  # world-z based: apply rotation so object coords = world-ish
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    o = cyl((0, 0, 0), Rf, L, fuse, rot=(0, R(90), 0), v=64); fz(o)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=Rf, location=(L / 2, 0, 0)); n = C.active_object
    n.scale = (2.0, 1, 1); n.data.materials.append(fuse); smooth(n); fz(n)
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=Rf, radius2=0.35, depth=9, location=(-L / 2 - 4.5, 0, 0.15), rotation=(0, R(-90), 0))
    tc = C.active_object; tc.data.materials.append(fuse); smooth(tc); fz(tc)
    # windows
    for i in range(34):
        box((L / 2 - 5 - i * 0.75, -Rf * 0.985, 0.45), (0.28, 0.08, 0.38), win, 0.06)
    box((L / 2 + 1.9, -1.1, 0.75), (1.3, 0.5, 0.45), win, 0.1, rot=(R(-20), 0, R(-12)))
    # wings
    def wing(side):
        bpy.ops.mesh.primitive_cube_add(size=1); o = C.active_object
        v = o.data.vertices
        root_c, tip_c, span, sweep = 9.0, 2.4, 17.0, 9.0
        pts = {(-1,-1,-1):(-root_c/2,0,-0.35), (1,-1,-1):(root_c/2,0,-0.35), (-1,-1,1):(-root_c/2,0,0.35), (1,-1,1):(root_c/2,0,0.35),
               (-1,1,-1):(-sweep-tip_c/2,span,0.9), (1,1,-1):(-sweep+tip_c/2,span,0.9), (-1,1,1):(-sweep-tip_c/2,span,1.05), (1,1,1):(-sweep+tip_c/2,span,1.05)}
        for vv in v:
            k = tuple(int(round(c * 2)) for c in vv.co); x, y, z = pts[k]; vv.co = (x, y * side, z)
        o.location = (1.0, 0, -1.0); o.data.materials.append(paint)
        bm = o.modifiers.new('b', 'BEVEL'); bm.width = 0.12; bm.segments = 3
        return o
    wing(1); wing(-1)
    for side in (1, -1):   # engines
        e = cyl((2.5, side * 6.2, -2.4), 1.15, 4.4, paint, rot=(0, R(90), 0), v=48)
        cyl((4.75, side * 6.2, -2.4), 0.95, 0.1, pmat('fan', '#1A1D22', rough=0.3, metal=1.0), rot=(0, R(90), 0), v=48)
        box((2.2, side * 6.2, -1.45), (2.4, 0.25, 0.9), paint, 0.05)
    # tail fin + stabilizers
    bpy.ops.mesh.primitive_cube_add(size=1); fin = C.active_object
    for vv in fin.data.vertices:
        x, y, z = vv.co
        if z > 0: vv.co = (x * 3.0 - 4.5, y * 0.35, 8.0)
        else: vv.co = (x * 7.0, y * 0.6, 0)
    fin.location = (-L / 2 - 3, 0, 1.4); fin.data.materials.append(belly); bm = fin.modifiers.new('b', 'BEVEL'); bm.width = 0.1
    for side in (1, -1):
        bpy.ops.mesh.primitive_cube_add(size=1); st = C.active_object
        for vv in st.data.vertices:
            x, y, z = vv.co
            if y > 0: vv.co = (x * 1.8 - 3.0, 6.5, z * 0.3 + 0.4)
            else: vv.co = (x * 4.5, 0, z * 0.45)
        st.scale = (1, side, 1); st.location = (-L / 2 - 4.5, 0, 0.8); st.data.materials.append(paint)
    light('AREA', (20, -30, 25), 9000, '#DCE4FF', 15, tgt=(0, 0, 0))
    light('AREA', (-25, 20, 10), 5000, '#B48CFF', 10, tgt=(0, 0, 0))
    light('AREA', (5, 0, -25), 1500, '#6A7CFF', 15, tgt=(0, 0, 0))
    bg.inputs[0].default_value = (*srgb('#2A2A48'), 1); bg.inputs[1].default_value = 0.6
    camera((38, -46, 16), (-1, 0, -0.5), 50)

S.render.filepath = a.out
bpy.ops.render.render(write_still=True)
print('WROTE', a.out)
