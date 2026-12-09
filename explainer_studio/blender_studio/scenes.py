"""Set plates + hero props. python scenes.py -- --what apron|engine_close|blade|bus|soup --out x.png [--res] [--samples]"""
import bpy, sys, math, argparse
from mathutils import Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
p = argparse.ArgumentParser()
p.add_argument('--what', default='apron'); p.add_argument('--out', default='/tmp/s.png')
p.add_argument('--res', default='1920x1080'); p.add_argument('--samples', type=int, default=48)
a = p.parse_args(argv)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene; C = bpy.context

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]
def set_in(n, names, v):
    for k in names:
        if k in n.inputs: n.inputs[k].default_value = v; return
def mat(name, hexc, rough=0.4, coat=0.0, metal=0.0, emis=None, estr=0.0, sheen=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    set_in(b, ['Base Color'], (*srgb(hexc), 1)); set_in(b, ['Roughness'], rough); set_in(b, ['Metallic'], metal)
    set_in(b, ['Coat Weight', 'Clearcoat'], coat); set_in(b, ['Sheen Weight'], sheen)
    if emis: set_in(b, ['Emission Color', 'Emission'], (*srgb(emis), 1)); set_in(b, ['Emission Strength'], estr)
    return m
def fin(o, m, sub=2, bevel=0, smooth=True):
    if bevel:
        bm = o.modifiers.new('b', 'BEVEL'); bm.width = bevel; bm.segments = 4; bm.limit_method = 'ANGLE'
    if sub:
        s = o.modifiers.new('s', 'SUBSURF'); s.levels = sub; s.render_levels = sub
    o.data.materials.append(m)
    for f in o.data.polygons: f.use_smooth = smooth
    return o
def empty(loc):
    e = bpy.data.objects.new('e', None); e.location = loc; C.collection.objects.link(e); return e
def area(loc, size, power, col, tgt):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = power; d.size = size; d.color = srgb(col)
    o = bpy.data.objects.new('l', d); o.location = loc; C.collection.objects.link(o)
    c = o.constraints.new('TRACK_TO'); c.target = empty(tgt); c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
def camera(loc, tgt, lens=40, f=2.8, focus=None):
    cd = bpy.data.cameras.new('c'); cd.lens = lens; cd.sensor_width = 36
    cam = bpy.data.objects.new('c', cd); cam.location = loc; C.collection.objects.link(cam); S.camera = cam
    t = empty(tgt); c = cam.constraints.new('TRACK_TO'); c.target = t; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
    if focus is not None:
        cd.dof.use_dof = True; cd.dof.focus_distance = focus; cd.dof.aperture_fstop = f
def sky(top, horizon, strength=1.0):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (*srgb(top), 1); bg.inputs[1].default_value = strength * 0.6
    if top == horizon: return
    # curved gradient backdrop
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=90, depth=60, end_fill_type='NOTHING', location=(0, 0, 22))
    o = C.active_object
    m = bpy.data.materials.new('skyg'); m.use_nodes = True; nt = m.node_tree
    out = nt.nodes['Material Output']; nt.nodes.remove(nt.nodes['Principled BSDF'])
    em = nt.nodes.new('ShaderNodeEmission'); tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB'); e = ramp.color_ramp.elements
    e[0].position = 0.36; e[0].color = (*srgb(horizon), 1); e[1].position = 0.75; e[1].color = (*srgb(top), 1)
    mid = e.new(0.47); mid.color = (*srgb('#C24E7A'), 1)
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], ramp.inputs[0])
    nt.links.new(ramp.outputs[0], em.inputs[0]); em.inputs[1].default_value = strength
    nt.links.new(em.outputs[0], out.inputs[0]); o.data.materials.append(m)
    o.visible_shadow = False
    return
def _unused(top, horizon, strength=1.0):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; nt = w.node_tree
    bg = nt.nodes['Background']; bg.inputs[1].default_value = strength
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.0; ramp.color_ramp.elements[0].color = (*srgb(horizon), 1)
    ramp.color_ramp.elements[1].position = 0.45; ramp.color_ramp.elements[1].color = (*srgb(top), 1)
    nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    nt.links.new(tc.outputs['Generated'] if False else tc.outputs['Normal'], sep.inputs[0])
    nt.links.new(sep.outputs['Z'], ramp.inputs[0]); nt.links.new(ramp.outputs[0], bg.inputs[0])

M_NAC = mat('nac', '#E9EEF5', rough=0.22, coat=0.6)
M_NACIN = mat('nacin', '#22314D', rough=0.4, metal=0.6)
M_FAN = mat('fan', '#9AA8BC', rough=0.25, metal=0.9)
M_SPIN = mat('spin', '#0D2B52', rough=0.2, coat=0.8)
M_HOT = mat('hot', '#FF6A1A', emis='#FF5A12', estr=12)
M_TEAL = mat('teal', '#17A5A8', rough=0.4, coat=0.3)

def jet_engine(loc, scale=1.0, rotz=0):
    root = empty(loc); root.scale = (scale,) * 3; root.rotation_euler.z = math.radians(rotz)
    # nacelle: lathe profile via spin
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.6, depth=3.6, end_fill_type='NOTHING', location=(0, 0, 0), rotation=(math.radians(90), 0, 0))
    n = C.active_object; n.parent = root
    sol = n.modifiers.new('sol', 'SOLIDIFY'); sol.thickness = 0.22
    fin(n, M_NAC, sub=0, bevel=0.08)
    bpy.ops.mesh.primitive_torus_add(major_radius=1.6, minor_radius=0.16, location=(0, -1.8, 0), rotation=(math.radians(90), 0, 0))
    lip = C.active_object; lip.parent = root; fin(lip, M_NAC, sub=1)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=1.45, depth=0.05, location=(0, 0.3, 0), rotation=(math.radians(90), 0, 0))
    back = C.active_object; back.parent = root; fin(back, M_NACIN, sub=0)
    # fan blades
    for i in range(22):
        ang = i / 22 * 2 * math.pi
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0))
        b = C.active_object; b.parent = root
        b.scale = (0.2, 0.03, 1.28); r = 0.78
        b.location = (math.sin(ang) * r, -1.0, math.cos(ang) * r)
        b.rotation_euler = (0, -ang, 0); b.rotation_mode = 'XYZ'
        b.rotation_euler = (0, ang, 0)
        tw = b.modifiers.new('tw', 'SIMPLE_DEFORM'); tw.deform_method = 'TWIST'; tw.angle = math.radians(35); tw.deform_axis = 'Z'
        fin(b, M_FAN, sub=1, bevel=0.01)
    # spinner cone
    bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=0.42, depth=0.9, location=(0, -1.25, 0), rotation=(math.radians(90), 0, 0))
    sp = C.active_object; sp.parent = root; fin(sp, M_SPIN, sub=2)
    # hot core glow ring visible through blades + exhaust glow
    bpy.ops.mesh.primitive_torus_add(major_radius=0.7, minor_radius=0.16, location=(0, -0.5, 0), rotation=(math.radians(90), 0, 0))
    hc = C.active_object; hc.parent = root; fin(hc, M_HOT, sub=1)
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.75, depth=1.0, location=(0, 2.1, 0), rotation=(math.radians(90), 0, 0))
    ex = C.active_object; ex.parent = root; fin(ex, mat('exh', '#3A4660', rough=0.3, metal=0.8), sub=0, bevel=0.05)
    pl = bpy.data.lights.new('core', 'POINT'); pl.energy = 400; pl.color = srgb('#FF7A2A'); pl.shadow_soft_size = 0.5
    po = bpy.data.objects.new('core', pl); po.parent = root; po.location = (0, -0.3, 0); C.collection.objects.link(po)
    # pylon
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0.6, 2.0)); py = C.active_object; py.parent = root
    py.scale = (0.25, 2.4, 1.0); fin(py, M_NAC, sub=2, bevel=0.1)
    return root

rx, ry = map(int, a.res.split('x'))
S.render.resolution_x = rx; S.render.resolution_y = ry
S.render.engine = 'CYCLES'; S.cycles.samples = a.samples; S.cycles.use_denoising = True; S.cycles.max_bounces = 6
S.view_settings.view_transform = 'AgX'
try: S.view_settings.look = 'AgX - Punchy'
except Exception: pass
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'

if a.what in ('apron', 'engine_close'):
    sky('#1B2A55', '#FF9A55', 0.9)
    bpy.ops.mesh.primitive_plane_add(size=200); g = C.active_object
    fin(g, mat('tarmac', '#2B3550', rough=0.62, coat=0.05), sub=0)
    for x in (-0.6,):  # taxi line
        bpy.ops.mesh.primitive_plane_add(size=1, location=(x + 2.5, 0, 0.005)); l = C.active_object; l.scale = (0.12, 60, 1)
        fin(l, mat('line', '#F5C84A', rough=0.5, emis='#F5C84A', estr=0.3), sub=0)
    jet_engine((-3.6, 1.5, 2.25), 1.15, rotz=38)
    # distant hangars + runway lights
    for i, x in enumerate((-34, -16, 6, 24)):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 70, 2.5)); h = C.active_object; h.scale = (13, 6, 5)
        fin(h, mat('hang', '#3C4F85', rough=0.6), sub=0, bevel=0.05); h.scale=(13,6,1.6); h.location.z=0.8
    for i in range(24):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12, location=(-20 + i * 2.2, 30, 0.12))
        fin(C.active_object, mat('rl%d' % i, '#FFFFFF', emis=('#3FF2FF' if i % 2 else '#FFB060'), estr=20), sub=0)
    area((-8, -6, 9), 6, 2200, '#FFD2A0', (0, 0, 1))
    area((6, 6, 9), 3, 1800, '#3FF2FF', (-3, 1.5, 2.2))
    if a.what == 'apron':
        camera((2.6, -12.5, 2.3), (-0.6, 0, 2.0), lens=35, f=4.0, focus=12.5)
    else:
        camera((1.0, -5.2, 2.0), (-2.6, 0.4, 2.2), lens=40, f=2.8, focus=6.0)
    # mist layer through compositor-free trick: big translucent planes
    S.render.film_transparent = False

elif a.what == 'blade':
    S.render.film_transparent = True
    sky('#050B18', '#050B18', 0.2)
    # airfoil blade: subdivided cube, tapered + twisted, nickel-gold
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 1.2))
    b = C.active_object; b.scale = (0.9, 0.22, 2.0)
    m1 = b.modifiers.new('bev', 'BEVEL'); m1.width = 0.08; m1.segments = 4
    sd = b.modifiers.new('s', 'SUBSURF'); sd.levels = 3; sd.render_levels = 3
    tw = b.modifiers.new('tw', 'SIMPLE_DEFORM'); tw.deform_method = 'TWIST'; tw.angle = math.radians(40); tw.deform_axis = 'Z'
    bd = b.modifiers.new('bd', 'SIMPLE_DEFORM'); bd.deform_method = 'BEND'; bd.angle = math.radians(20); bd.deform_axis = 'Z'
    bm = mat('nickel', '#E3A447', rough=0.2, metal=1.0, coat=0.25)
    b.data.materials.append(bm)
    for f in b.data.polygons: f.use_smooth = True
    # root platform + fir tree
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.0)); r = C.active_object; r.scale = (1.3, 0.7, 0.25)
    fin(r, bm, sub=2, bevel=0.06)
    for i in range(3):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.25 - i * 0.18)); f = C.active_object; f.scale = (0.75 - i * 0.12, 0.5, 0.14)
        fin(f, bm, sub=1, bevel=0.03)
    # cooling holes rows: tiny cyan emissive dots on leading edge
    for row in range(0):
        for i in range(9):
            z = 0.4 + i * 0.22
            bpy.ops.mesh.primitive_uv_sphere_add(radius=0.025, location=(-0.42 + row * 0.08, -0.12, z))
            fin(C.active_object, mat('hole', '#00E0FF', emis='#00E0FF', estr=8), sub=0)
    area((-3, -4, 4), 3, 600, '#FFB070', (0, 0, 1))
    area((3, 2, 3), 2, 900, '#3FF2FF', (0, 0, 1))
    area((0, -4, -1), 3, 150, '#9EC2FF', (0, 0, 1))
    camera((2.2, -8.8, 1.6), (0, 0, 1.0), lens=50)

elif a.what == 'bus':
    S.render.film_transparent = True
    sky('#2A3F66', '#2A3F66', 0.6)
    red = mat('red', '#E0262E', rough=0.25, coat=0.7); win = mat('win', '#0E1A30', rough=0.05, coat=1.0)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 1.25)); bb = C.active_object; bb.scale = (4.2, 1.2, 2.3)
    fin(bb, red, sub=2, bevel=0.12)
    for z in (0.95, 1.85):
        for i in range(5):
            bpy.ops.mesh.primitive_cube_add(size=1, location=(-1.6 + i * 0.8, -0.58, z)); w = C.active_object; w.scale = (0.62, 0.1, 0.45)
            fin(w, win, sub=2, bevel=0.08)
    for x in (-1.3, 1.3):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.35, depth=0.25, location=(x, -0.5, 0.25), rotation=(math.radians(90), 0, 0))
        fin(C.active_object, mat('tire', '#14161C', rough=0.7), sub=1)
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, -0.6, 1.45)); s = C.active_object; s.scale = (4.0, 0.05, 0.12)
    fin(s, mat('stripe', '#F5C84A', rough=0.4), sub=1, bevel=0.02)
    area((-4, -6, 6), 5, 1500, '#FFD9A8', (0, 0, 1)); area((4, 4, 4), 2, 1200, '#3FF2FF', (0, 0, 1))
    camera((2.5, -9, 2.6), (0, 0, 1.2), lens=45)

elif a.what == 'soup':
    S.render.film_transparent = True
    sky('#2A3F66', '#2A3F66', 0.6)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, 0, 0.6)); bw = C.active_object; bw.scale = (1, 1, 0.6)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    for v in bw.data.vertices: v.select = v.co.z > 0.0
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.delete(type='VERT'); bpy.ops.object.mode_set(mode='OBJECT')
    sol = bw.modifiers.new('so', 'SOLIDIFY'); sol.thickness = 0.08
    fin(bw, mat('bowl', '#17A5A8', rough=0.2, coat=0.8), sub=2)
    bpy.ops.mesh.primitive_cylinder_add(radius=0.9, depth=0.02, location=(0, 0, 0.5)); sp = C.active_object
    fin(sp, mat('soup', '#E8892B', rough=0.15, coat=0.5, emis='#FF7A20', estr=0.4), sub=0)
    area((-3, -4, 4), 3, 700, '#FFD9A8', (0, 0, 0.5)); area((3, 3, 3), 2, 600, '#3FF2FF', (0, 0, 0.5))
    camera((0, -4.5, 2.6), (0, 0, 0.35), lens=50)

S.render.filepath = a.out
bpy.ops.render.render(write_still=True)
print('WROTE', a.out)
