// Shared blog posts data
const blogPosts = [
    {
        id: 1,
        title: "on finding your visual voice (and why it takes longer than you think)",
        date: "January 2, 2025",
        tags: ["art education", "personal"],
        thumbnail: "https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Visual+Voice",
        content: `
            <p>I've been thinking a lot about style lately. Not in the "what brushes should I use" way, but in the deeper sense of what makes your work recognizably yours.</p>
            
            <p>Here's something I wish someone had told me earlier: your visual voice isn't something you invent. It's something you discover by making a lot of work and noticing what keeps showing up.</p>
            
            <div class="post-image large">
                <img src="https://via.placeholder.com/800x500/6B7280/FFFFFF?text=Example+Artwork" alt="Example artwork showing style development">
                <div class="image-caption">Three years of work, side by side</div>
            </div>
            
            <p>When I look back at my work from three years ago, I can see the through-line. The things I was drawn to then are still here now - just refined. More intentional. But it took making hundreds of drawings to see the pattern.</p>
            
            <p>The frustrating part is that you can't rush this. You have to put in the hours. But you can be smart about it: pay attention to what excites you, what problems you keep trying to solve, what you gravitate toward when no one's watching.</p>
        `
    },
    {
        id: 2,
        title: "breaking down a perspective study (with photos)",
        date: "December 30, 2024",
        tags: ["perspective", "tutorial"],
        thumbnail: "https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Perspective+Study",
        content: `
            <p>I did a perspective study this week that really clicked some things into place, so I wanted to break down the process.</p>
            
            <p>The assignment from Will Weston was to find a photo with strong perspective and reconstruct the scene from a different angle. Here's what I learned:</p>
            
            <div class="image-grid grid-2">
                <div class="post-image">
                    <img src="https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Reference+Photo" alt="Original reference photo">
                </div>
                <div class="post-image">
                    <img src="https://via.placeholder.com/400x300/6B7280/FFFFFF?text=My+Study" alt="Perspective study">
                </div>
            </div>
            
            <p>First, I established the horizon line by finding where parallel lines converged. This is always step one. Always. If you don't know where your horizon is, you're just guessing.</p>
            
            <p>Then I mapped out the major planes - the floor, the walls, the ceiling. Getting these right makes everything else fall into place. It's like building the skeleton before adding the skin.</p>
            
            <div class="post-image medium">
                <img src="https://via.placeholder.com/600x400/6B7280/FFFFFF?text=Perspective+Grid+Overlay" alt="Perspective grid breakdown">
                <div class="image-caption">Horizon line and vanishing points marked</div>
            </div>
            
            <p>The thing that surprised me: once I had the structure right, the details were almost easy. But when I tried to skip ahead to details without nailing the perspective first, everything felt wrong and I couldn't figure out why.</p>
            
            <p>Perspective isn't just technical. It's the foundation that lets you be creative with confidence.</p>
        `
    },
    {
        id: 3,
        title: "why i'm teaching the way i wished i'd been taught",
        date: "December 28, 2024",
        tags: ["teaching", "art education", "personal"],
        thumbnail: "https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Teaching+Philosophy",
        content: `
            <p>When I started teaching on Preply, I had this realization: I was teaching the way I'd been taught. And that wasn't necessarily good.</p>
            
            <p>Most art instruction is built around a very specific cultural framework - one that assumes everyone learns the same way, has access to the same resources, and shares the same artistic references. But that's not reality.</p>
            
            <p>I have students from all over the world. Different ages, different backgrounds, different reasons for wanting to learn. And the traditional "here's how to hold a pencil, now draw this sphere" approach doesn't work for everyone.</p>
            
            <div class="image-grid grid-3">
                <div class="post-image">
                    <img src="https://via.placeholder.com/300x300/6B7280/FFFFFF?text=Student+Work+1" alt="Student artwork example 1">
                </div>
                <div class="post-image">
                    <img src="https://via.placeholder.com/300x300/6B7280/FFFFFF?text=Student+Work+2" alt="Student artwork example 2">
                </div>
                <div class="post-image">
                    <img src="https://via.placeholder.com/300x300/6B7280/FFFFFF?text=Student+Work+3" alt="Student artwork example 3">
                </div>
            </div>
            <div class="image-caption">Work from three different students, same principles, different applications</div>
            
            <p>So I'm building something different. Not throwing out fundamentals - those matter. But teaching them in a way that meets people where they are. Letting students bring their own cultural references. Acknowledging that there's more than one "right" way to approach drawing.</p>
            
            <p>This is what I wish I'd had when I was starting out. Someone who could teach the technical stuff without erasing everything else I brought to the table.</p>
        `
    },
    {
        id: 4,
        title: "thoughts on whalepunk and building worlds",
        date: "December 25, 2024",
        tags: ["worldbuilding", "comics", "personal"],
        thumbnail: "https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Whalepunk+Concept",
        content: `
            <p>I've been developing this comic idea for a while now - alternate 1899 Edinburgh, but with whale-based technology instead of coal and steam. Whalepunk, I guess?</p>
            
            <p>The challenge with worldbuilding is knowing when to stop. You can spend years developing a world and never actually make the story. I know because I've done it.</p>
            
            <div class="post-image large">
                <img src="https://via.placeholder.com/800x450/6B7280/FFFFFF?text=Edinburgh+Concept+Art" alt="Concept art of alternate Edinburgh">
            </div>
            
            <p>But here's what I'm learning: the world doesn't have to be complete before you start. In fact, it probably shouldn't be. The story shapes the world as much as the world shapes the story.</p>
            
            <p>Right now I'm focusing on the characters and their immediate environment. How does whale oil work differently than petroleum? What does that change about class structure, about architecture, about daily life? I'm figuring it out as I draw.</p>
            
            <p>The point isn't to build a perfect world. The point is to build a world that serves the story I want to tell.</p>
        `
    },
    {
        id: 5,
        title: "quick tip: mixing reference photos for environment design",
        date: "December 22, 2024",
        tags: ["tutorial", "environment design"],
        thumbnail: "https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Environment+Design",
        content: `
            <p>Here's something I use all the time when designing environments: don't rely on a single reference photo.</p>
            
            <p>Instead, collect 3-5 photos of similar spaces and pull elements from each. Take the lighting from one, the architecture from another, the color palette from a third.</p>
            
            <div class="image-grid grid-2">
                <div class="post-image">
                    <img src="https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Reference+Collage" alt="Multiple reference photos">
                </div>
                <div class="post-image">
                    <img src="https://via.placeholder.com/400x300/6B7280/FFFFFF?text=Final+Design" alt="Final environment design">
                </div>
            </div>
            
            <p>This does two things: First, it keeps you from accidentally copying someone else's photo too closely. Second, it forces you to make intentional choices about what matters for your scene.</p>
            
            <p>When you're combining references, you have to understand the underlying principles. You can't just copy - you have to think about why things work. That's where the learning happens.</p>
        `
    }
];
