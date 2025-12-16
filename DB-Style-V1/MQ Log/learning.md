Learning Log – Message Queues
Why I Started Learning Message Queues

Whenever I was learning system design, one thing kept coming up again and again:

“Use a message queue to handle load / protect your system from overkill requests.”

But honestly, for a long time, that’s all I knew.

I mostly heard about AWS SQS, and the idea felt very abstract.
I knew what to use, but not why, how, or what happens inside.

So instead of starting with tools, I decided to start the way I personally understand things best:

Overview → Advantages → Disadvantages → Internals

Because if you understand these three, the technology already makes sense.

What Is a Message Queue (In Simple Terms)

A message queue is a system that allows different parts of an application to communicate asynchronously.

Instead of one service directly calling another and waiting for a response:

A producer sends a message

A broker stores and manages it

A consumer processes it later

This helps systems stay stable, scalable, and decoupled.

Where Message Queues Are Used

Some common real-world use cases:

Handling traffic spikes (protecting systems from overload)

Background jobs (emails, notifications, reports)

Order processing systems

Event-driven architectures

Distributed systems and microservices

Advantages of Message Queues

Decoupling: Producer and consumer don’t depend on each other

Scalability: Multiple consumers can process messages

Reliability: Messages are not lost if a service crashes

Traffic smoothing: Helps handle sudden request bursts

Asynchronous processing: Faster response for users

Disadvantages of Message Queues

Added complexity

Harder debugging

Message ordering issues

At-least-once delivery → duplicates

Requires careful design (ACKs, retries, DLQ)

Message queues solve problems — but they also introduce new ones if not designed properly.

How I Approached Learning This

I didn’t want to just use a message queue.

I wanted to build one from scratch.

I used around 30–35% AI, mostly for:

Understanding what message queues are

Why they are used

Where they are used

High-level concepts and references

The rest was hands-on learning and building.

I strongly believe:

The real learning happens when you break things and fix them yourself.

Prior Experience That Helped

Earlier, I had already built Redis from scratch.

That project helped me a lot here:

Understanding persistence

Handling in-memory data

Thinking about performance

Designing simple but correct systems

Because of that, message queues didn’t feel completely alien.

Core Components of a Message Queue

At the heart of any MQ system, there are three main components:

1. Producer

Sends messages
Does not care how or when they are processed

2. Broker

The brain of the system
Manages lifecycle, retries, persistence, timeouts
Decides when a message is complete

3. Consumer

Processes messages
Sends ACK after successful processing
Advanced Internal Components
When going deeper, I implemented:
Dead Letter Queue (DLQ)
Stores messages that failed too many times
Helps with debugging and fault isolation
Write Ahead Log (WAL)
Makes the system persistent
Ensures messages are not lost on crashes
Stores the current state of the queue and in-flight messages
These two components made me realize why real MQ systems are complex.
Different Message Queue Implementations I Tried

I experimented with multiple queue backends:

In-memory
File-based
Redis
Kafka
PostgreSQL

Difficulty Ranking (My Experience)

From easiest to hardest:
Memory Queue
Redis Queue
Kafka Queue
PostgreSQL Queue
PostgreSQL was the hardest because:

I had to learn it from scratch

SQL + state management took time
Job locking and ordering are non-trivial
Project Structure Versions
v0

Focused on fundamentals
MemoryQueue
FileQueue

Understanding basic queue mechanics

v1
Multiple queue backends
Config-based backend switching
Broker-centric architecture
Redis / Kafka / PostgreSQL support
Time Taken

Overall, this learning and implementation took me around 2.5 days.

It was intense, but extremely rewarding.
My Honest Take on Using AI While Coding

I know not everyone will agree with this, but this is my experience.

Using too much AI in previous projects:
Made me slower at thinking
Reduced my ability to write code on my own
Made debugging harder
For this project, I intentionally limited AI usage during the coding phase.

And honestly:

I learned much faster and deeper.

Yes, this log is refined using AI —
but the thoughts, experience, and conclusions are mine.

Final Thoughts
Learning message queues this way:
Gave me confidence in system design
Helped me understand why tools like SQS, Kafka, RabbitMQ exist
Changed how I think about distributed systems

If you want to learn message queues:
Don’t start with tools. Start with concepts. Then build one.
That’s what worked for me.

