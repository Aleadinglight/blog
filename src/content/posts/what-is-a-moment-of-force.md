---
title: 'What is a moment of force?'
description: 'A moment of force, or torque, tells you how strongly a force turns an object. It grows with the force and with the distance from the turning point.'
pubDate: '2027-01-02'
tags: ['physics']
---

Push a door near its handle, and it opens easily. Push it close to the hinges, and it is much harder to open. The door is the same, but your push has a weaker turning effect near the hinges. In physics, this turning effect is called the moment of a force, or torque.

"Moment" may seem like a strange name, because in daily life it means a short time. The word comes from the Latin [*momentum*](https://en.wiktionary.org/wiki/momentum), which first meant "movement". It later took on several meanings, including a short time. Physics uses it for how well a force can turn something. Vietnamese has two separate words: "khoảnh khắc" for the short time, and "mô-men" for the turning effect.

## Torque and equilibrium conditions

### Torque is a turning effect

A [force](/blog/posts/what-is-a-force/) is a push or a pull. Torque tells you how strongly that push or pull turns an object around a point, such as the hinges of a door.

Two things make the torque bigger:

- **A stronger force.** Pushing harder turns the door more easily.
- **A longer distance from the turning point.** This is why door handles are placed far from the hinges.

As a formula, torque $M$ is the force $F$ times the distance $d$:

$$
M = Fd
$$

An object can turn in two directions. By convention, counter-clockwise torque is positive and clockwise torque is negative.

### The direction of the force matters

Now push on the edge of the door, straight towards the hinges. The door doesn't turn, however hard you push. A force turns an object best when it pushes at a right angle to it. When the force is tilted, only part of it helps to turn the object.

The distance $d$ takes care of this. It is not always the distance to the place where you push. It is the shortest distance from the turning point to the line that the force acts along. This line is called the line of action.

![A bar that can turn about point A. A force F acts at the far end of the bar, at an angle θ to it. The line of action of the force is extended with a dashed line. The distance d runs from A to that line and meets it at a right angle.](../../data/moment-of-force.svg)

In the figure, the bar turns around point $A$. The dashed line extends the line of action, and the red line is $d$. The red line meets the dashed line at a right angle, and it is shorter than the bar.

If you know the length $r$ from $A$ to the force, and the angle $\theta$ between the bar and the line of action, you can calculate $d$:

$$
d = r\sin\theta
$$

### When an object is in equilibrium

Equilibrium means that everything acting on an object cancels out. An object that is at rest then stays at rest.

Here we look at a rigid body, which is an object that keeps its shape when forces act on it. It can move in two ways: it can move from one place to another, and it can turn. So two things must cancel out.

**The forces must cancel.** Then the object doesn't start to move away:

$$
\sum \vec F = 0
$$

**The torques must cancel.** Then the object doesn't start to turn. This must be true around any point you choose:

$$
\sum M = 0
$$

The symbol $\sum$ means "add them all up".

Both are needed. Imagine a steering wheel with your right hand pushing up and your left hand pulling down equally hard. The two forces cancel, so the wheel doesn't move away. But both hands turn it the same way, so the torques don't cancel and the wheel turns.
