---
title: 'What is a moment of force?'
description: 'A moment of force, or torque, measures how strongly a force turns a body: the force times its perpendicular distance from the axis.'
pubDate: '2027-01-02'
tags: ['physics']
---

The word "moment" comes from the Latin [*momentum*](https://en.wiktionary.org/wiki/momentum), which meant movement. It also came to mean a short time, and weight or influence. The short time became the everyday "moment", while in physics a moment is the turning effect of a force. Vietnamese keeps the two apart: "khoảnh khắc" is a short time, and "mô-men" is the turning effect. You can feel the physics meaning on a seesaw, where the same person has more turning effect when they sit further from the centre.

![A bar that can turn about point A. A force F acts at the far end of the bar, at an angle θ to it. The line of action of the force is extended with a dashed line. The distance d runs from A to that line and meets it at a right angle.](../../data/moment-of-force.svg)

| | What it is | Formula |
|---|---|---|
| **1. Torque** | the turning effect of a force about an axis | $M = Fd$ |
| **2. Perpendicular distance** | the distance from the axis to the line of action | $d = r\sin\theta$ |
| **3. Equilibrium** | the forces cancel, and so do the torques | $\sum \vec F = 0$ and $\sum M = 0$ |

## Torque and equilibrium conditions

"Moment of force" and "torque" mean the same thing in this post. Forces are explained in [What is a force?](/blog/posts/what-is-a-force/).

### 1. Torque

Torque measures how strongly a force turns a body about an axis. It is not a force itself. For a force $F$ and an axis $A$:

$$
M = Fd
$$

Here $d$ is the perpendicular distance from the axis to the line of action of the force. The unit is the newton metre (N·m).

A larger force gives more torque, and so does a larger distance. This is why a door is easier to open when you push far from the hinges.

Torque also has a sign, because a body can turn two ways. In this post, counter-clockwise is positive and clockwise is negative.

### 2. Perpendicular distance

The line of action is the straight line that the force acts along. In the figure, the dashed line extends it past the bar.

The distance $d$ must meet this line at a right angle. When the force is at an angle to the bar, $d$ is shorter than the bar, so the length of the bar can't be used directly.

**Use trigonometry to find the distance.** Let $r$ be the distance from the axis to the point where the force acts, and $\theta$ the angle between the bar and the line of action. In the figure, $r$, $d$ and the dashed line form a right triangle, so:

$$
d = r\sin\theta
$$

The torque is then:

$$
M = Fr\sin\theta
$$

There are two special cases:

- **The force is perpendicular to the bar.** Then $\sin 90^\circ = 1$ and $d = r$, which gives the largest torque.
- **The force points along the bar.** Then $\sin 0^\circ = 0$ and $d = 0$. The line of action passes through the axis, so the force doesn't turn the bar.

### 3. Equilibrium of a rigid body

A body is called rigid if its shape does not change when forces act on it. Real bodies always bend a little, but often so little that it can be ignored.

A rigid body can move in two ways: it can move from place to place, and it can rotate. Each needs its own condition.

The body has no acceleration if the total force on it is zero:

$$
\sum \vec F = 0
$$

Its rotation does not speed up or slow down if the torques about any point cancel each other:

$$
\sum M = 0
$$

These two equations are the equilibrium conditions of a rigid body. A body at rest stays at rest when both are true.

**Check both conditions, because one does not guarantee the other.** Imagine turning a steering wheel with one hand pushing up and the other pulling down equally hard. The total force is zero, but both hands turn the wheel the same way, so the torques add up and it starts to rotate.

When the total force is zero, the total torque is the same about every point. It is then enough to check the torque about one point, so choose one that many forces pass through. Those forces have $d = 0$ and drop out of the equation.
