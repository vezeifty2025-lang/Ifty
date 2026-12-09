"""Hero mascot "BOLT" — glossy navy robot head, cyan glowing eyes, teal puffer vest.
Usage: python hero_rig.py -- --pose wave --mood excited --out x.png [--turn 0] [--scene none|lab|...] [--res 1920x1080] [--samples 48]
Rig = hierarchy of joint empties (FK) with rigid beveled/subdivided parts parented to them -> zero mesh clipping.
"""
import bpy, sys, math, argparse, os
from mathutils import Vector, Euler

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
p = argparse.ArgumentParser()
p.add_argument('--pose', default='idle'); p.add_argument('--mood', default='happy')
p.add_argument('--turn', type=float, default=-18.0)
p.add_argument('--scene', default='none'); p.add_argument('--res', default='1920x1080')
p.add_argument('--samples', type=int, default=48); p.add_argument('--out', default='/tmp/hero.png')
p.add_argument('--cam', default='mid')  # mid | close | wide | turn
p.add_argument('--blink', type=int, default=0)
a = p.parse_args(argv)

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
C = bpy.context

def srgb(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return [((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c]

def set_in(node, names, v):
    for n in names:
        if n in node.inputs:
            node.inputs[n].default_value = v; return

def mat(name, hexc, rough=0.4, coat=0.0, sheen=0.0, metal=0.0, emis=None, estr=0.0, bump=0.0, bumpscale=30):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    set_in(b, ['Base Color'], (*srgb(hexc), 1)); set_in(b, ['Roughness'], rough)
    set_in(b, ['Metallic'], metal)
    set_in(b, ['Coat Weight', 'Clearcoat'], coat); set_in(b, ['Coat Roughness'], 0.06)
    set_in(b, ['Sheen Weight', 'Sheen'], sheen); set_in(b, ['Sheen Roughness'], 0.35)
    if emis:
        set_in(b, ['Emission Color', 'Emission'], (*srgb(emis), 1)); set_in(b, ['Emission Strength'], estr)
    if bump > 0:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = bumpscale
        n.inputs['Detail'].default_value = 6
        w = nt.nodes.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 6
        w.wave_type = 'RINGS'; w.bands_direction = 'Z'
        mix = nt.nodes.new('ShaderNodeMath'); mix.operation = 'ADD'
        nt.links.new(n.outputs['Fac'], mix.inputs[0]); nt.links.new(w.outputs['Fac'], mix.inputs[1])
        bn = nt.nodes.new('ShaderNodeBump'); bn.inputs['Strength'].default_value = bump
        nt.links.new(mix.outputs[0], bn.inputs['Height']); nt.links.new(bn.outputs['Normal'], b.inputs['Normal'])
    return m

M_HEAD = mat('head', '#0D2B52', rough=0.18, coat=0.8)
M_VISOR = mat('visor', '#050B18', rough=0.08, coat=1.0)
M_EYE = mat('eye', '#00C8F0', rough=0.3, emis='#00E0FF', estr=2.4)
M_VEST = mat('vest', '#17A5A8', rough=0.45, sheen=0.6, coat=0.15, bump=0.12)
M_LIMB = mat('limb', '#123A6B', rough=0.28, coat=0.5)
M_JOINT = mat('joint', '#0A1F3D', rough=0.35, coat=0.3)
M_SHOE = mat('shoe', '#F2F4F7', rough=0.35, coat=0.4)
M_SOLE = mat('sole', '#17A5A8', rough=0.5)
M_ANT = mat('ant', '#00F0FF', rough=0.2, emis='#7FF8FF', estr=6)

def link(o, parent=None):
    C.collection.objects.link(o)
    if parent: o.parent = parent
    return o

def empty(name, loc, parent=None):
    e = bpy.data.objects.new(name, None); e.location = loc; e.empty_display_size = 0.1
    return link(e, parent)

def finish(o, m, sub=2, bevel=0.0, smooth=True):
    if bevel > 0:
        bm = o.modifiers.new('bev', 'BEVEL'); bm.width = bevel; bm.segments = 5; bm.limit_method = 'ANGLE'
    s = o.modifiers.new('sub', 'SUBSURF'); s.levels = sub; s.render_levels = sub + 1
    o.data.materials.append(m)
    for poly in o.data.polygons: poly.use_smooth = smooth
    return o

def add_obj(op, name, m, loc, parent, scale=(1, 1, 1), rot=(0, 0, 0), sub=2, bevel=0.0, **kw):
    op(location=(0, 0, 0), **kw)
    o = C.active_object; o.name = name
    C.collection.objects.unlink(o) if False else None
    o.parent = parent; o.location = loc; o.scale = scale; o.rotation_euler = rot
    return finish(o, m, sub, bevel)

def sphere(name, m, loc, parent, scale=(1, 1, 1), rot=(0, 0, 0), sub=1):
    return add_obj(bpy.ops.mesh.primitive_uv_sphere_add, name, m, loc, parent, scale, rot, sub=sub, segments=32, ring_count=16, radius=1)

def box(name, m, loc, parent, scale, bevel=0.35, rot=(0, 0, 0)):
    return add_obj(bpy.ops.mesh.primitive_cube_add, name, m, loc, parent, scale, rot, sub=2, bevel=bevel, size=2)

def capsule(name, m, length, radius, parent, taper=0.85):
    """capsule along -Z from parent origin (a limb segment hanging from its joint)."""
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=radius, depth=length, location=(0, 0, -length / 2))
    o = C.active_object; o.name = name; o.parent = parent; o.location = (0, 0, -length / 2)
    # taper bottom ring
    for v in o.data.vertices:
        if v.co.z < 0: v.co.x *= taper; v.co.y *= taper
    finish(o, m, sub=2)
    sphere(name + '_capT', m, (0, 0, 0), parent, scale=(radius,) * 3)
    sphere(name + '_capB', m, (0, 0, -length), parent, scale=(radius * taper,) * 3)
    return o

# ---------------- RIG ----------------
root = empty('root', (0, 0, 0))
hips = empty('hips', (0, 0, 1.05), root)
chest = empty('chest', (0, 0, 0.18), hips)
neck = empty('neck', (0, 0, 0.78), chest)
headJ = empty('headJ', (0, 0, 0.12), neck)

# puffer vest: 4 inflated stacked segments
for i, (z, rx, ry) in enumerate([(0.07, 0.50, 0.40), (0.26, 0.57, 0.45), (0.45, 0.60, 0.46), (0.63, 0.54, 0.43)]):
    s = sphere(f'vest{i}', M_VEST, (0, 0, z), chest, scale=(rx, ry, 0.165), sub=2)
belly = sphere('core', M_JOINT, (0, 0, 0.33), chest, scale=(0.46, 0.36, 0.38))
pelvis = sphere('pelvis', M_LIMB, (0, 0, -0.02), hips, scale=(0.40, 0.32, 0.18))
collar = sphere('collar', M_JOINT, (0, 0, 0.0), neck, scale=(0.26, 0.24, 0.07))
bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.15, depth=0.2, location=(0,0,0)); nk=C.active_object; nk.parent=neck; nk.location=(0,0,0.08); finish(nk, M_JOINT, 1)

# head: rounded box + visor + eyes + antenna
head = box('head', M_HEAD, (0, 0, 0.46), headJ, (0.62, 0.52, 0.46), bevel=0.42)
visor = box('visor', M_VISOR, (0, -0.37, 0.44), headJ, (0.50, 0.18, 0.31), bevel=0.30)
eyeL = empty('eyeL', (-0.19, -0.535, 0.47), headJ); eyeR = empty('eyeR', (0.19, -0.535, 0.47), headJ)
MOOD = {
    #           eye scale(x,z)   brow z, brow rot(deg) inner-up positive, brow offset
    'happy':    ((0.095, 0.120), 0.20, -8, 0.0),
    'excited':  ((0.105, 0.150), 0.24, -14, 0.0),
    'shocked':  ((0.120, 0.170), 0.28, 0, 0.0),
    'thinking': ((0.095, 0.075), 0.18, 14, 0.0),
    'strained': ((0.105, 0.045), 0.15, 22, 0.0),
}
es, bz, brot, _ = MOOD.get(a.mood, MOOD['happy'])
ez = 0.018 if a.blink else es[1]
for side, e in ((-1, eyeL), (1, eyeR)):
    o = sphere('eyeball' + str(side), M_EYE, (0, 0, 0), e, scale=(es[0], 0.03, ez), sub=2)
    brow = box('brow' + str(side), M_EYE, (0, 0.005, bz), e, (0.085, 0.018, 0.016), bevel=0.6,
               rot=(0, math.radians(brot) * side * -1, 0))
    if a.mood == 'thinking' and side == 1:
        brow.location.z += 0.05
# glowing cheek panels (subtle)
mouthJ = empty('mouth', (0, -0.54, 0.26), headJ)
if a.mood in ('excited', 'happy', 'shocked'):
    sx, sz = {'excited': (0.11, 0.06), 'happy': (0.09, 0.03), 'shocked': (0.05, 0.065)}[a.mood]
    sphere('mouthGlow', M_EYE, (0, 0, 0), mouthJ, scale=(sx, 0.02, sz), sub=2)
else:
    box('mouthLine', M_EYE, (0, 0, 0), mouthJ, (0.07, 0.012, 0.012), bevel=0.6)
# ear pods + antenna
for s in (-1, 1):
    sphere('ear' + str(s), M_JOINT, (0.63 * s, 0, 0.46), headJ, scale=(0.07, 0.17, 0.17))
    sphere('earRing' + str(s), M_ANT, (0.68 * s, 0, 0.46), headJ, scale=(0.02, 0.09, 0.09))
bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.025, depth=0.28, location=(0, 0, 0))
ant = C.active_object; ant.parent = headJ; ant.location = (0.18, 0.05, 1.03); ant.rotation_euler = (0, math.radians(12), 0)
finish(ant, M_JOINT, 1)
sphere('antBall', M_ANT, (0.21, 0.05, 1.17), headJ, scale=(0.065,) * 3)

# arms
def arm(side):
    sh = empty('shoulder' + str(side), (0.74 * side, 0, 0.58), chest)
    sphere('shPad' + str(side), M_VEST, (0, 0, 0), sh, scale=(0.17, 0.17, 0.17), sub=2)
    capsule('upper' + str(side), M_LIMB, 0.38, 0.10, sh)
    el = empty('elbow' + str(side), (0, 0, -0.38), sh)
    sphere('elJ' + str(side), M_JOINT, (0, 0, 0), el, scale=(0.095,) * 3)
    capsule('lower' + str(side), M_LIMB, 0.32, 0.095, el)
    wr = empty('wrist' + str(side), (0, 0, -0.34), el)
    sphere('mitten' + str(side), M_SHOE, (0, 0, -0.10), wr, scale=(0.13, 0.10, 0.15), sub=2)
    sphere('thumb' + str(side), M_SHOE, (-0.09 * side, -0.05, -0.03), wr, scale=(0.05, 0.05, 0.07), sub=2)
    return sh, el, wr

def leg(side):
    hp = empty('hip' + str(side), (0.2 * side, 0, -0.08), hips)
    capsule('thigh' + str(side), M_LIMB, 0.36, 0.13, hp)
    kn = empty('knee' + str(side), (0, 0, -0.36), hp)
    sphere('knJ' + str(side), M_JOINT, (0, 0, 0), kn, scale=(0.115,) * 3)
    capsule('shin' + str(side), M_LIMB, 0.36, 0.12, kn)
    an = empty('ankle' + str(side), (0, 0, -0.38), kn)
    sphere('shoe' + str(side), M_SHOE, (0, -0.08, -0.08), an, scale=(0.16, 0.25, 0.12), sub=2)
    sphere('sole' + str(side), M_SOLE, (0, -0.08, -0.16), an, scale=(0.165, 0.255, 0.04), sub=2)
    return hp, kn, an

L = arm(-1); R = arm(1); LL = leg(-1); RL = leg(1)

def rot(o, x=0, y=0, z=0):
    o.rotation_euler = Euler((math.radians(x), math.radians(y), math.radians(z)))
def rotarm(o, x=0, y=0, z=0):
    rot(o, x, -y, z)

# poses: (deg) shoulder x(fwd -) y(out), elbow x
POSES = {
    'idle':    dict(L=((0, -12, 0), (-10, 0, 0)), R=((0, 12, 0), (-10, 0, 0)), head=(0, 0, 0), chest=(0, 0, 0)),
    'wave':    dict(L=((0, -14, 0), (-12, 0, 0)), R=((0, 150, 0), (0, -10, -40)), head=(0, 8, 0), chest=(0, -4, 0)),
    'present': dict(L=((-20, -20, 0), (-30, 0, 0)), R=((-60, 55, 0), (-25, 0, 0)), head=(0, -6, 10), chest=(0, 0, 6)),
    'shock':   dict(L=((-30, -110, 0), (-70, 0, 0)), R=((-30, 110, 0), (-70, 0, 0)), head=(-8, 0, 0), chest=(-6, 0, 0)),
    'think':   dict(L=((-10, -14, 0), (-15, 0, 0)), R=((-70, 25, 0), (-115, 0, 0)), head=(6, -10, 0), chest=(0, 3, 0)),
    'point':   dict(L=((0, -14, 0), (-10, 0, 0)), R=((-80, 75, 0), (-5, 0, 0)), head=(0, 0, 18), chest=(0, 0, 8)),
    'cheer':   dict(L=((0, -160, 0), (0, 0, 0)), R=((0, 160, 0), (0, 0, 0)), head=(-10, 0, 0), chest=(-5, 0, 0)),
    'hold':    dict(L=((-65, -8, 0), (-55, 0, 0)), R=((-65, 8, 0), (-55, 0, 0)), head=(12, 0, 0), chest=(4, 0, 0)),
    'strain':  dict(L=((-60, -40, 0), (-60, 0, 0)), R=((-60, 40, 0), (-60, 0, 0)), head=(10, 0, 0), chest=(12, 0, 0)),
}
P = POSES.get(a.pose, POSES['idle'])
rotarm(L[0], *P['L'][0]); rot(L[1], *P['L'][1]); rotarm(R[0], *P['R'][0]); rot(R[1], *P['R'][1])
rot(headJ, *P['head']); rot(chest, *P['chest'])
if a.pose == 'cheer': hips.location.z += 0.0
rot(LL[0], 0, -3, 0); rot(RL[0], 0, 3, 0)
root.rotation_euler.z = math.radians(a.turn)

# ---------------- LOOK ----------------
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (*srgb('#2A3F66'), 1); bg.inputs[1].default_value = 0.55

def area(name, loc, size, power, col, target=(0, 0, 1.3)):
    d = bpy.data.lights.new(name, 'AREA'); d.energy = power; d.size = size; d.color = srgb(col)
    o = bpy.data.objects.new(name, d); o.location = loc; C.collection.objects.link(o)
    t = empty(name + '_t', target); c = o.constraints.new('TRACK_TO'); c.target = t
    c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
    return o

area('key', (-4.5, -5.5, 6), 4.0, 900, '#FFD9A8')
area('fill', (5, -4, 2.5), 5.0, 220, '#9EC2FF')
area('rim', (3.5, 4.5, 4.5), 1.6, 1300, '#3FF2FF')
area('rim2', (-4, 4, 3.5), 1.5, 650, '#8A7BFF')

# ground: shadow catcher (alpha) or scene floor
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0)); floor = C.active_object
if a.scene == 'none':
    floor.is_shadow_catcher = True
    S.render.film_transparent = True
else:
    floor.data.materials.append(mat('floor', '#1B2A4A', rough=0.35, coat=0.3))

# camera
cd = bpy.data.cameras.new('cam'); cd.sensor_width = 36
cam = bpy.data.objects.new('cam', cd); C.collection.objects.link(cam); S.camera = cam
CAMS = {'mid': ((0, -9.0, 2.0), (0, 0, 1.55), 45), 'close': ((0, -5.2, 2.4), (0, 0, 2.15), 50),
        'wide': ((0, -12.5, 2.4), (0, 0, 1.4), 40), 'turn': ((0, -11, 1.8), (0, 0, 1.4), 40)}
loc, tgt, lens = CAMS[a.cam]
cd.lens = lens; cam.location = loc
tt = empty('camT', tgt); c = cam.constraints.new('TRACK_TO'); c.target = tt; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
cd.dof.use_dof = a.scene != 'none'; cd.dof.focus_object = headJ; cd.dof.aperture_fstop = 2.2

# render
rx, ry = map(int, a.res.split('x'))
S.render.resolution_x = rx; S.render.resolution_y = ry; S.render.resolution_percentage = 100
S.render.engine = 'CYCLES'; S.cycles.samples = a.samples; S.cycles.use_denoising = True
S.cycles.use_adaptive_sampling = True; S.cycles.max_bounces = 6
try:
    S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'
except Exception:
    try: S.view_settings.look = 'Punchy'
    except Exception: pass
S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA'
S.render.filepath = a.out
bpy.ops.render.render(write_still=True)
print('WROTE', a.out)
