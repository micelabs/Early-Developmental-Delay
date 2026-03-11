import { useState, useEffect, useRef } from "react";

// ─── Activity Repository (50+ Activities) ──────────────────────────────────
const ACTIVITIES = [
  // SPEECH & LANGUAGE (12)
  { id: 1, name: "Picture Naming", domain: "Speech & Language", target: "Vocabulary", purpose: "Improve word recognition and speech production", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Picture flashcards", instructions: ["Show a picture card to the child.", "Ask 'What is this?'", "Wait 5 seconds for response.", "Praise any attempt, model correct word if needed.", "Repeat with 5–8 pictures."], duration: 5, success: "Child names 3+ objects correctly", severity: ["Mild","Moderate"] },
  { id: 2, name: "Animal Sound Imitation", domain: "Speech & Language", target: "Vocalization", purpose: "Stimulate oral motor and vocalization skills", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Animal picture cards or toys", instructions: ["Show animal to child.", "Make the animal sound (moo, woof, etc.).", "Encourage child to copy.", "Clap and praise each attempt.", "Try 6–8 different animals."], duration: 5, success: "Child imitates 3+ animal sounds", severity: ["Mild","Moderate","Severe"] },
  { id: 3, name: "Story Picture Discussion", domain: "Speech & Language", target: "Narrative Skills", purpose: "Build sentence formation and storytelling", ageMin: 4, ageMax: 10, difficulty: "Intermediate", materials: "Story picture book or printed sequence cards", instructions: ["Show a 3-picture sequence.", "Ask 'What happened first?'", "Encourage child to describe each picture.", "Ask 'And then what?'", "Summarize the story together."], duration: 8, success: "Child forms 2+ sentences describing story", severity: ["Mild"] },
  { id: 4, name: "Blowing Cotton Ball", domain: "Speech & Language", target: "Oral Motor", purpose: "Strengthen oral muscles for speech production", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Cotton ball, straw, flat surface", instructions: ["Place cotton ball on table.", "Show child how to blow through straw.", "Let child blow cotton ball across table.", "Vary distances for challenge.", "Repeat 5 times."], duration: 5, success: "Child blows cotton ball 30cm with straw", severity: ["Mild","Moderate","Severe"] },
  { id: 5, name: "Two-Word Combinations", domain: "Speech & Language", target: "Expressive Language", purpose: "Expand utterance length", ageMin: 2, ageMax: 4, difficulty: "Beginner", materials: "Action picture cards", instructions: ["Show action picture (dog running).", "Model: 'Dog run!'", "Ask child to say it.", "Praise and repeat with new cards.", "Build up to 5 combinations."], duration: 5, success: "Child produces 3+ two-word combinations", severity: ["Mild","Moderate"] },
  { id: 6, name: "Yes/No Question Practice", domain: "Speech & Language", target: "Language Comprehension", purpose: "Develop basic comprehension and response", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Real objects or pictures", instructions: ["Hold up object (banana).", "Ask 'Is this a shoe?'", "Wait for yes/no response (verbal or gesture).", "Praise correct response.", "Repeat with 8 questions."], duration: 5, success: "Child correctly answers 5/8 questions", severity: ["Moderate","Severe"] },
  { id: 7, name: "Rhyming Songs", domain: "Speech & Language", target: "Phonological Awareness", purpose: "Develop sound patterns and rhythm", ageMin: 3, ageMax: 7, difficulty: "Beginner", materials: "None (or nursery rhyme book)", instructions: ["Sing a familiar rhyme slowly.", "Pause before rhyming word.", "Wait for child to fill in.", "Exaggerate rhyming sounds.", "Repeat 3–4 songs."], duration: 7, success: "Child fills in 3+ rhyming words", severity: ["Mild","Moderate"] },
  { id: 8, name: "Request Making", domain: "Speech & Language", target: "Functional Communication", purpose: "Teach functional requesting for needs", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Preferred snacks or toys", instructions: ["Hold desired item out of reach.", "Wait and look expectantly.", "If no response, model 'I want ___.'", "Reward any communication attempt.", "Repeat with different items."], duration: 5, success: "Child requests 3+ items verbally or by gesture", severity: ["Moderate","Severe"] },
  { id: 9, name: "Sentence Completion", domain: "Speech & Language", target: "Grammar", purpose: "Practice sentence structure", ageMin: 4, ageMax: 8, difficulty: "Intermediate", materials: "Picture cards", instructions: ["Show picture, start a sentence.", "'The boy is ___.' (running).", "Child completes the sentence.", "Praise and expand ('Yes! Running fast!').", "Repeat with 8 pictures."], duration: 6, success: "Child completes 6/8 sentences", severity: ["Mild"] },
  { id: 10, name: "Labeling Objects", domain: "Speech & Language", target: "Receptive Language", purpose: "Build vocabulary recognition", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Common household objects", instructions: ["Place 3 objects on table.", "Say 'Give me the cup.'", "Prompt if needed.", "Switch objects after each success.", "Practice 10 different objects."], duration: 5, success: "Child identifies 7/10 objects on request", severity: ["Moderate","Severe"] },
  { id: 11, name: "Describing Words Game", domain: "Speech & Language", target: "Vocabulary Expansion", purpose: "Build adjective use and description skills", ageMin: 4, ageMax: 8, difficulty: "Intermediate", materials: "Objects of different sizes/colors/textures", instructions: ["Present two objects.", "Ask 'How are they different?'", "Model descriptive words.", "Child picks an object and describes it.", "Repeat 5 times."], duration: 7, success: "Child uses 2+ describing words per object", severity: ["Mild"] },
  { id: 12, name: "Tongue Exercises", domain: "Speech & Language", target: "Oral Motor", purpose: "Strengthen tongue muscles for articulation", ageMin: 3, ageMax: 8, difficulty: "Beginner", materials: "Mirror", instructions: ["Sit in front of mirror together.", "Do tongue movements: up, down, side-side.", "Child copies each movement.", "Hold each 3 seconds.", "Do 5 repetitions of each."], duration: 5, success: "Child completes 3 tongue movements independently", severity: ["Moderate","Severe"] },

  // COGNITIVE SKILLS (10)
  { id: 13, name: "Matching Cards", domain: "Cognitive Skills", target: "Visual Discrimination", purpose: "Develop matching and categorization skills", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Matching card pairs", instructions: ["Lay 4 pairs face up.", "Pick one card, say 'Find the same!'", "Child finds matching card.", "Celebrate each match.", "Increase pairs as skill grows."], duration: 6, success: "Child matches 3/4 pairs correctly", severity: ["Mild","Moderate","Severe"] },
  { id: 14, name: "Object Sorting", domain: "Cognitive Skills", target: "Categorization", purpose: "Teach classification by color, shape, or size", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Colored blocks or household objects", instructions: ["Mix objects together.", "Show two sorting bins.", "Model sorting one object.", "Ask child to sort the rest.", "Try color, then shape, then size."], duration: 6, success: "Child sorts 8/10 objects correctly", severity: ["Mild","Moderate"] },
  { id: 15, name: "Simple Puzzles", domain: "Cognitive Skills", target: "Problem Solving", purpose: "Develop spatial reasoning and persistence", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "3–6 piece wooden or foam puzzle", instructions: ["Show completed puzzle picture.", "Remove pieces one at a time.", "Guide child to replace pieces.", "Give hints pointing to correct location.", "Reduce prompting each session."], duration: 7, success: "Child completes puzzle with minimal help", severity: ["Mild","Moderate","Severe"] },
  { id: 16, name: "Sequence Ordering", domain: "Cognitive Skills", target: "Logical Thinking", purpose: "Develop understanding of order and sequence", ageMin: 4, ageMax: 8, difficulty: "Intermediate", materials: "3–4 part story sequence cards", instructions: ["Shuffle the sequence cards.", "Ask 'What happens first?'", "Child orders all cards.", "Discuss why they chose that order.", "Increase to 5 cards when ready."], duration: 7, success: "Child orders 3-card sequence correctly", severity: ["Mild"] },
  { id: 17, name: "Number Counting Game", domain: "Cognitive Skills", target: "Numeracy", purpose: "Build early numeracy and counting skills", ageMin: 3, ageMax: 7, difficulty: "Beginner", materials: "Blocks or counters (1–10)", instructions: ["Place 5 blocks on table.", "Count together pointing to each.", "Ask child to count.", "Add/remove blocks.", "Practice numbers 1–10."], duration: 5, success: "Child counts to 5 with one-to-one correspondence", severity: ["Mild","Moderate"] },
  { id: 18, name: "Color Identification", domain: "Cognitive Skills", target: "Color Concepts", purpose: "Teach color naming and recognition", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Colored crayons or objects", instructions: ["Hold up a colored object.", "Say 'This is red!'", "Ask 'What color is this?'", "Practice with 5 colors.", "Play 'Find something red!' around room."], duration: 5, success: "Child identifies 4/5 colors correctly", severity: ["Mild","Moderate","Severe"] },
  { id: 19, name: "Memory Card Game", domain: "Cognitive Skills", target: "Working Memory", purpose: "Improve short-term visual memory", ageMin: 4, ageMax: 10, difficulty: "Intermediate", materials: "8 pairs of picture cards", instructions: ["Place 4 pairs face down.", "Take turns flipping 2 cards.", "Keep pairs if they match.", "Count pairs at end.", "Add more pairs over time."], duration: 8, success: "Child finds 3+ pairs in session", severity: ["Mild"] },
  { id: 20, name: "Shape Recognition", domain: "Cognitive Skills", target: "Visual Perception", purpose: "Identify and name basic shapes", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Shape cutouts or blocks", instructions: ["Show each shape and name it.", "Trace the shape together.", "Mix shapes and ask child to sort.", "'Find the circle!'", "Practice circle, square, triangle, rectangle."], duration: 5, success: "Child names and sorts 3/4 shapes", severity: ["Mild","Moderate","Severe"] },
  { id: 21, name: "Cause & Effect Play", domain: "Cognitive Skills", target: "Reasoning", purpose: "Understand simple cause and effect", ageMin: 3, ageMax: 7, difficulty: "Intermediate", materials: "Wind-up toy or pop-up toy", instructions: ["Show toy and ask 'What will happen?'", "Wind it up and release.", "Discuss what happened.", "Let child operate toy.", "Ask 'Why did it move?'"], duration: 5, success: "Child predicts/explains one cause-effect relationship", severity: ["Mild","Moderate"] },
  { id: 22, name: "Simple Instructions Following", domain: "Cognitive Skills", target: "Comprehension", purpose: "Follow 2-step instructions", ageMin: 3, ageMax: 6, difficulty: "Beginner", materials: "Common objects", instructions: ["Give 2-step instruction: 'Pick up the ball and put it in the box.'", "Wait 5 seconds.", "Prompt with gesture if needed.", "Praise completion.", "Repeat 5 different instructions."], duration: 5, success: "Child follows 3/5 two-step instructions", severity: ["Mild","Moderate","Severe"] },

  // FINE MOTOR SKILLS (8)
  { id: 23, name: "Bead Threading", domain: "Fine Motor Skills", target: "Hand-Eye Coordination", purpose: "Improve pincer grasp and coordination", ageMin: 3, ageMax: 7, difficulty: "Beginner", materials: "Large beads and thick string", instructions: ["Show child how to thread bead.", "Hold string taut to assist.", "Encourage child to thread 5 beads.", "Count beads together.", "Increase bead count each session."], duration: 7, success: "Child threads 5 beads independently", severity: ["Mild","Moderate"] },
  { id: 24, name: "Playdough Shapes", domain: "Fine Motor Skills", target: "Hand Strength", purpose: "Develop finger strength and dexterity", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Playdough", instructions: ["Roll playdough into ball together.", "Flatten it.", "Make a snake shape.", "Press cookie cutter shapes.", "Pinch and pull to build strength."], duration: 8, success: "Child completes 3 playdough shapes", severity: ["Mild","Moderate","Severe"] },
  { id: 25, name: "Scissor Cutting Practice", domain: "Fine Motor Skills", target: "Tool Use", purpose: "Develop scissor skills and bilateral coordination", ageMin: 4, ageMax: 8, difficulty: "Intermediate", materials: "Child safety scissors, thick paper with lines", instructions: ["Show proper scissor grip.", "Cut fringe along edge of paper.", "Progress to straight lines.", "Then curved lines.", "Reduce hand-over-hand support."], duration: 7, success: "Child cuts along a straight line independently", severity: ["Mild"] },
  { id: 26, name: "Sticker Peeling", domain: "Fine Motor Skills", target: "Pincer Grasp", purpose: "Develop precision and finger coordination", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Sticker sheets, paper", instructions: ["Show how to peel sticker at corner.", "Child peels sticker.", "Place on paper to make picture.", "Repeat with 8–10 stickers.", "Encourage design choices."], duration: 5, success: "Child peels 5+ stickers independently", severity: ["Mild","Moderate","Severe"] },
  { id: 27, name: "Tearing Paper", domain: "Fine Motor Skills", target: "Bilateral Coordination", purpose: "Strengthen hand coordination", ageMin: 2, ageMax: 5, difficulty: "Beginner", materials: "Colorful paper, glue, base paper", instructions: ["Demonstrate tearing paper into small pieces.", "Child tears paper.", "Arrange torn pieces into collage.", "Glue pieces down.", "Display finished artwork."], duration: 7, success: "Child tears 10+ paper pieces independently", severity: ["Mild","Moderate","Severe"] },
  { id: 28, name: "Peg Board Game", domain: "Fine Motor Skills", target: "Precision", purpose: "Develop precision placement skills", ageMin: 3, ageMax: 7, difficulty: "Beginner", materials: "Peg board with pegs", instructions: ["Show child how to insert peg.", "Make a pattern (color, row).", "Ask child to continue pattern.", "Count pegs when done.", "Create a design together."], duration: 6, success: "Child inserts 10 pegs accurately", severity: ["Mild","Moderate"] },
  { id: 29, name: "Coloring Within Lines", domain: "Fine Motor Skills", target: "Visual-Motor Control", purpose: "Improve crayon control and precision", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Simple coloring sheet, crayons", instructions: ["Choose simple picture (sun, house).", "Name each part to color.", "Demonstrate coloring in strokes.", "Encourage child to stay inside lines.", "Praise effort, not perfection."], duration: 8, success: "Child colors 50% within lines", severity: ["Mild","Moderate"] },
  { id: 30, name: "Zipping and Buttoning", domain: "Fine Motor Skills", target: "Self-Care Skills", purpose: "Develop dressing independence", ageMin: 4, ageMax: 8, difficulty: "Intermediate", materials: "Zipper board or jacket, button board", instructions: ["Demonstrate zipping up slowly.", "Guide child's hands.", "Practice unzipping first.", "Then full zip.", "Do 5 practice rounds."], duration: 7, success: "Child completes zip with minimal help", severity: ["Mild","Moderate"] },

  // GROSS MOTOR SKILLS (7)
  { id: 31, name: "Ball Rolling", domain: "Gross Motor Skills", target: "Coordination", purpose: "Develop bilateral coordination and motor control", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Medium ball", instructions: ["Sit facing child with legs apart.", "Roll ball to child.", "Ask child to roll it back.", "Vary speed and distance.", "Practice 10 turns each."], duration: 5, success: "Child rolls ball back on target 5 times", severity: ["Mild","Moderate","Severe"] },
  { id: 32, name: "Obstacle Crawling", domain: "Gross Motor Skills", target: "Motor Planning", purpose: "Build body awareness and motor coordination", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Cushions, chairs, tunnels (rolled blanket)", instructions: ["Set up simple obstacle course.", "Demonstrate going through.", "Guide child through first time.", "Encourage independence.", "Time and track improvement."], duration: 8, success: "Child completes obstacle course with 1 prompt", severity: ["Mild","Moderate","Severe"] },
  { id: 33, name: "Jumping on Both Feet", domain: "Gross Motor Skills", target: "Balance", purpose: "Develop jumping and core balance", ageMin: 3, ageMax: 7, difficulty: "Beginner", materials: "Open floor space", instructions: ["Stand beside child.", "Demonstrate jumping in place.", "Hold child's hands to jump together.", "Count 10 jumps.", "Progress to independent jumping."], duration: 5, success: "Child jumps 5 times independently", severity: ["Mild","Moderate"] },
  { id: 34, name: "Kicking a Ball", domain: "Gross Motor Skills", target: "Leg Coordination", purpose: "Develop lower limb coordination", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Large soft ball", instructions: ["Place ball on floor.", "Demonstrate kicking motion.", "Help child kick ball.", "Set up a target (box, cones).", "Kick 8 times."], duration: 5, success: "Child kicks ball toward target 5 times", severity: ["Mild","Moderate","Severe"] },
  { id: 35, name: "Balance Beam Walking", domain: "Gross Motor Skills", target: "Balance & Coordination", purpose: "Improve balance and postural control", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Balance beam or tape line on floor", instructions: ["Show child how to walk on line.", "Walk arms out to the side for balance.", "Walk forward, then backward.", "Add challenges: eyes closed.", "Praise each attempt."], duration: 6, success: "Child walks beam without stepping off 3 times", severity: ["Mild","Moderate"] },
  { id: 36, name: "Catching a Ball", domain: "Gross Motor Skills", target: "Hand-Eye Coordination", purpose: "Develop visual tracking and catching", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Soft ball", instructions: ["Start close (1 meter).", "Throw ball slowly to child's chest.", "Cue 'Ready? Catch!'", "Increase distance gradually.", "Track successful catches."], duration: 6, success: "Child catches ball 5/10 throws", severity: ["Mild","Moderate"] },
  { id: 37, name: "Stair Climbing", domain: "Gross Motor Skills", target: "Leg Strength", purpose: "Build leg strength and alternating steps", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Indoor stairs with railing", instructions: ["Walk beside child at stairs.", "Hold railing together.", "Encourage alternating feet.", "Count steps together.", "Celebrate reaching top."], duration: 5, success: "Child climbs 5 stairs alternating feet", severity: ["Mild","Moderate","Severe"] },

  // SENSORY REGULATION (6)
  { id: 38, name: "Sensory Bin Exploration", domain: "Sensory Regulation", target: "Tactile Tolerance", purpose: "Reduce tactile defensiveness and sensory aversion", ageMin: 2, ageMax: 7, difficulty: "Beginner", materials: "Bin with rice, sand, or dried beans; small toys", instructions: ["Show sensory bin calmly.", "Touch materials yourself first.", "Invite child to touch.", "Hide small toys inside.", "Increase time each session."], duration: 7, success: "Child explores bin for 2+ minutes", severity: ["Moderate","Severe"] },
  { id: 39, name: "Deep Pressure Massage", domain: "Sensory Regulation", target: "Proprioception", purpose: "Calm the nervous system through proprioceptive input", ageMin: 2, ageMax: 8, difficulty: "Beginner", materials: "None (or massage roller)", instructions: ["Explain what you'll do.", "Apply firm pressure to shoulders, arms, legs.", "Use slow, rhythmic strokes.", "Ask 'Does this feel okay?'", "Do 3–5 minutes before activity."], duration: 5, success: "Child tolerates massage and shows calmer behavior", severity: ["Moderate","Severe"] },
  { id: 40, name: "Bubble Blowing", domain: "Sensory Regulation", target: "Oral Sensory & Breath Control", purpose: "Improve breath control and oral sensory input", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Bubble wand and solution", instructions: ["Demonstrate blowing bubbles.", "Encourage child to blow.", "Catch bubbles together.", "Count bubbles.", "Make big and small bubbles."], duration: 5, success: "Child blows 3+ bubbles independently", severity: ["Mild","Moderate","Severe"] },
  { id: 41, name: "Calm Corner Time", domain: "Sensory Regulation", target: "Self-Regulation", purpose: "Teach child to identify and manage overstimulation", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Quiet corner, soft toys, blanket", instructions: ["Create a calm corner with soft items.", "Introduce it during calm time.", "Practice going there when stressed.", "Use timer (3–5 min).", "Praise returning calm."], duration: 8, success: "Child uses calm corner and returns regulated", severity: ["Moderate","Severe"] },
  { id: 42, name: "Texture Exploration Cards", domain: "Sensory Regulation", target: "Tactile Discrimination", purpose: "Develop tactile discrimination and tolerance", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Cards with different textures (rough, smooth, bumpy)", instructions: ["Touch each card together.", "Name the texture.", "Ask child to find 'the rough one.'", "Sort by texture.", "Increase variety over time."], duration: 5, success: "Child identifies 3 textures by name", severity: ["Mild","Moderate","Severe"] },
  { id: 43, name: "Heavy Work Activities", domain: "Sensory Regulation", target: "Proprioceptive Input", purpose: "Provide regulating proprioceptive feedback", ageMin: 3, ageMax: 8, difficulty: "Beginner", materials: "Weighted lap bag or groceries to carry", instructions: ["Ask child to carry grocery bag.", "Push a laundry basket.", "Wheelbarrow walk on hands.", "Do 5–10 minutes.", "Observe improved focus after."], duration: 7, success: "Child completes heavy work task cooperatively", severity: ["Moderate","Severe"] },

  // SOCIAL COMMUNICATION (7)
  { id: 44, name: "Turn Taking Game", domain: "Social Communication", target: "Social Skills", purpose: "Develop understanding of turn-taking in interaction", ageMin: 2, ageMax: 7, difficulty: "Beginner", materials: "Simple board game or ball", instructions: ["Say 'My turn!' and take turn.", "Say 'Your turn!' and prompt child.", "Use visual timer per turn.", "Praise waiting patiently.", "Play 5 rounds."], duration: 7, success: "Child takes and waits for turns 4/5 rounds", severity: ["Mild","Moderate","Severe"] },
  { id: 45, name: "Emotion Cards", domain: "Social Communication", target: "Emotional Recognition", purpose: "Identify and name basic emotions", ageMin: 3, ageMax: 8, difficulty: "Beginner", materials: "Emotion picture cards (happy, sad, angry, scared)", instructions: ["Show emotion card.", "Make the face yourself.", "Ask 'What feeling is this?'", "Name it if needed.", "Practice 5 emotions."], duration: 5, success: "Child names 3/5 emotions correctly", severity: ["Mild","Moderate"] },
  { id: 46, name: "Greeting Practice", domain: "Social Communication", target: "Pragmatic Skills", purpose: "Teach appropriate greetings and farewells", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "None (or puppet)", instructions: ["Use puppet to greet child.", "Model 'Hello, [Name]!'", "Prompt child to greet back.", "Practice goodbye wave.", "Repeat with different people/puppets."], duration: 5, success: "Child initiates or responds to greeting", severity: ["Mild","Moderate","Severe"] },
  { id: 47, name: "Cooperative Building", domain: "Social Communication", target: "Collaborative Play", purpose: "Develop shared attention and cooperative play", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Blocks or LEGO", instructions: ["Set a shared goal: 'Let's build a house!'", "Take turns placing pieces.", "Comment on each other's actions.", "Encourage child to direct.", "Celebrate finished structure together."], duration: 8, success: "Child participates for 5+ minutes cooperatively", severity: ["Mild","Moderate"] },
  { id: 48, name: "Eye Contact Games", domain: "Social Communication", target: "Joint Attention", purpose: "Increase eye contact and joint attention", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Preferred toy or bubbles", instructions: ["Hold toy near your eyes.", "Wait for child to look at you.", "Immediately reward with toy.", "Reduce prompt over time.", "Practice 10 opportunities."], duration: 5, success: "Child makes eye contact 6/10 opportunities", severity: ["Moderate","Severe"] },
  { id: 49, name: "Role Play Game", domain: "Social Communication", target: "Pretend Play", purpose: "Develop imaginative and social play skills", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Dress-up clothes or toy kitchen", instructions: ["Set up pretend scenario (shop, doctor).", "Assign roles.", "Model appropriate dialogue.", "Child responds in role.", "Switch roles."], duration: 8, success: "Child stays in role for 3+ minutes", severity: ["Mild"] },
  { id: 50, name: "Following Social Rules", domain: "Social Communication", target: "Behavioral Expectations", purpose: "Learn simple social rules (waiting, asking, sharing)", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Social story cards or picture rules chart", instructions: ["Show social story about a rule.", "Discuss why the rule exists.", "Role-play the scenario.", "Practice in natural setting.", "Praise rule-following."], duration: 7, success: "Child demonstrates the social rule in practice", severity: ["Mild","Moderate"] },

  // ATTENTION & LISTENING (6)
  { id: 51, name: "Listening Walk", domain: "Attention & Listening", target: "Auditory Awareness", purpose: "Develop listening and sound discrimination", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "Outdoor or indoor space", instructions: ["Walk quietly with child.", "Stop and listen together.", "Name sounds heard.", "Child identifies new sound.", "List 5+ sounds heard."], duration: 7, success: "Child identifies 3+ environmental sounds", severity: ["Mild","Moderate","Severe"] },
  { id: 52, name: "Simon Says", domain: "Attention & Listening", target: "Listening Compliance", purpose: "Develop sustained attention and listening", ageMin: 3, ageMax: 8, difficulty: "Beginner", materials: "None", instructions: ["Explain 'Simon Says' rules.", "Give action commands.", "Include some without 'Simon Says.'", "Praise correct following.", "Take turns being Simon."], duration: 7, success: "Child follows 5/8 correct Simon Says commands", severity: ["Mild","Moderate"] },
  { id: 53, name: "Musical Freeze Game", domain: "Attention & Listening", target: "Impulse Control", purpose: "Build listening attention and impulse control", ageMin: 3, ageMax: 8, difficulty: "Beginner", materials: "Music player", instructions: ["Play music and dance.", "Stop music suddenly.", "Child freezes.", "Praise freezing.", "Repeat 8 times."], duration: 6, success: "Child freezes correctly 6/8 times", severity: ["Mild","Moderate","Severe"] },
  { id: 54, name: "Story Listening Activity", domain: "Attention & Listening", target: "Sustained Attention", purpose: "Build attention span through story engagement", ageMin: 3, ageMax: 8, difficulty: "Intermediate", materials: "Short illustrated storybook", instructions: ["Choose short, engaging book.", "Read with expression.", "Ask simple questions.", "Child points to pictures.", "Ask 'What happened next?'"], duration: 8, success: "Child attends to story for full duration", severity: ["Mild","Moderate"] },
  { id: 55, name: "Sound Discrimination Drums", domain: "Attention & Listening", target: "Auditory Processing", purpose: "Develop auditory discrimination skills", ageMin: 2, ageMax: 6, difficulty: "Beginner", materials: "2 containers with different sounds (rice vs. beans)", instructions: ["Shake container without showing.", "Child picks which sound it makes.", "Repeat with pairs.", "Let child shake.", "Identify 5 sound pairs."], duration: 5, success: "Child discriminates 3/5 sound pairs", severity: ["Mild","Moderate","Severe"] },
  { id: 56, name: "Follow Instructions Game", domain: "Attention & Listening", target: "Comprehension & Attention", purpose: "Listen to and carry out instructions in sequence", ageMin: 3, ageMax: 7, difficulty: "Beginner", materials: "Common household objects", instructions: ["Give playful instructions sequence.", "'Hop to the door, knock, come back!'", "Child follows all steps.", "Start with 2-step, build to 3.", "Repeat 5 times."], duration: 6, success: "Child follows 3-step instruction correctly", severity: ["Mild","Moderate"] },
];

const DOMAINS = [...new Set(ACTIVITIES.map(a => a.domain))];
const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];

// ─── Helpers ───────────────────────────────────────────────────────────────
function getSeverity(score) {
  if (score <= 53) return "Mild";
  if (score <= 106) return "Moderate";
  return "Severe";
}

function generatePlan(child) {
  const severity = getSeverity(child.isaa);
  const eligible = ACTIVITIES.filter(a => {
    const ageOk = child.age >= a.ageMin && child.age <= a.ageMax;
    const sevOk = a.severity.includes(severity);
    return ageOk && sevOk;
  });

  const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const domainOrder = severity === "Severe"
    ? ["Sensory Regulation","Gross Motor Skills","Fine Motor Skills","Social Communication","Attention & Listening","Speech & Language","Cognitive Skills"]
    : severity === "Moderate"
    ? ["Speech & Language","Fine Motor Skills","Gross Motor Skills","Sensory Regulation","Social Communication","Attention & Listening","Cognitive Skills"]
    : ["Speech & Language","Cognitive Skills","Social Communication","Fine Motor Skills","Gross Motor Skills","Attention & Listening","Sensory Regulation"];

  const pool = [...eligible].sort((a,b) => {
    return domainOrder.indexOf(a.domain) - domainOrder.indexOf(b.domain);
  });

  const plan = {};
  let i = 0;
  days.forEach(day => {
    const count = day === "Sunday" ? 2 : 2 + Math.floor(Math.random() * 2);
    plan[day] = [];
    for (let j = 0; j < count; j++) {
      plan[day].push(pool[(i + j) % pool.length]);
    }
    i += count;
  });
  return plan;
}

// ─── Domain Colors ─────────────────────────────────────────────────────────
const DOMAIN_COLORS = {
  "Speech & Language": { bg: "#dbeafe", accent: "#3b82f6", icon: "🗣️" },
  "Cognitive Skills": { bg: "#fef9c3", accent: "#eab308", icon: "🧠" },
  "Fine Motor Skills": { bg: "#dcfce7", accent: "#22c55e", icon: "✋" },
  "Gross Motor Skills": { bg: "#ffedd5", accent: "#f97316", icon: "🏃" },
  "Sensory Regulation": { bg: "#f3e8ff", accent: "#a855f7", icon: "🌈" },
  "Social Communication": { bg: "#ffe4e6", accent: "#f43f5e", icon: "🤝" },
  "Attention & Listening": { bg: "#ccfbf1", accent: "#14b8a6", icon: "👂" },
};

const DOMAIN_ICONS = {
  "Speech & Language": "🗣️", "Cognitive Skills": "🧠",
  "Fine Motor Skills": "✋", "Gross Motor Skills": "🏃",
  "Sensory Regulation": "🌈", "Social Communication": "🤝",
  "Attention & Listening": "👂",
};

// ─── Styles ────────────────────────────────────────────────────────────────
const s = {
  app: { fontFamily: "'Nunito', 'Poppins', system-ui, sans-serif", minHeight: "100vh", background: "linear-gradient(135deg, #e0f2fe 0%, #f0fdf4 50%, #fefce8 100%)", display: "flex", flexDirection: "column", maxWidth: 430, margin: "0 auto", position: "relative", overflowX: "hidden" },
  header: { background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", padding: "18px 20px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", color: "#fff", boxShadow: "0 4px 20px rgba(59,130,246,0.3)", position: "sticky", top: 0, zIndex: 50 },
  headerTitle: { fontSize: 18, fontWeight: 800, letterSpacing: -0.5 },
  headerSub: { fontSize: 11, opacity: 0.85, fontWeight: 600 },
  nav: { display: "flex", background: "#fff", borderTop: "1px solid #e5e7eb", position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: 430, zIndex: 50, boxShadow: "0 -4px 20px rgba(0,0,0,0.08)" },
  navBtn: (active) => ({ flex: 1, padding: "10px 4px 8px", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, border: "none", background: "none", cursor: "pointer", color: active ? "#3b82f6" : "#9ca3af", transition: "all 0.2s" }),
  navLabel: { fontSize: 9, fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 },
  content: { flex: 1, padding: "16px 16px 80px", overflowY: "auto" },
  card: { background: "#fff", borderRadius: 20, padding: 20, marginBottom: 14, boxShadow: "0 2px 16px rgba(0,0,0,0.06)" },
  cardTitle: { fontSize: 16, fontWeight: 800, color: "#1e293b", marginBottom: 4 },
  input: { width: "100%", padding: "12px 16px", borderRadius: 14, border: "2px solid #e5e7eb", fontSize: 15, fontFamily: "inherit", outline: "none", boxSizing: "border-box", background: "#f8fafc", transition: "border 0.2s" },
  label: { fontSize: 13, fontWeight: 700, color: "#374151", marginBottom: 6, display: "block" },
  btn: (color="#3b82f6", light=false) => ({ background: light ? color+"15" : `linear-gradient(135deg, ${color}, ${color}cc)`, color: light ? color : "#fff", border: "none", borderRadius: 14, padding: "14px 20px", fontSize: 15, fontWeight: 800, cursor: "pointer", width: "100%", fontFamily: "inherit", boxShadow: light ? "none" : `0 4px 15px ${color}40`, transition: "all 0.2s", marginTop: 8 }),
  tag: (color) => ({ display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 20, background: color+"20", color: color, fontSize: 11, fontWeight: 700 }),
  pill: (active, color="#3b82f6") => ({ padding: "8px 16px", borderRadius: 30, border: `2px solid ${active ? color : "#e5e7eb"}`, background: active ? color : "#fff", color: active ? "#fff" : "#6b7280", fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s", fontFamily: "inherit" }),
  progressBar: (pct, color) => ({ height: 12, borderRadius: 6, background: "#e5e7eb", overflow: "hidden", position: "relative" }),
  progressFill: (pct, color) => ({ height: "100%", width: `${Math.min(pct,100)}%`, background: `linear-gradient(90deg, ${color}, ${color}99)`, borderRadius: 6, transition: "width 0.8s ease" }),
  sectionTitle: { fontSize: 13, fontWeight: 800, color: "#6b7280", textTransform: "uppercase", letterSpacing: 1, marginBottom: 12, marginTop: 4 },
  chip: (color) => ({ background: color+"15", color: color, borderRadius: 8, padding: "3px 8px", fontSize: 11, fontWeight: 700 }),
};

// ─── Main App ──────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("home");
  const [child, setChild] = useState(null);
  const [weekPlan, setWeekPlan] = useState(null);
  const [logs, setLogs] = useState({}); // { "actId-date": {status, rating, note} }
  const [favorites, setFavorites] = useState([]);
  const [activeActivity, setActiveActivity] = useState(null);
  const [activeDay, setActiveDay] = useState(null);

  const nav = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "plan", icon: "📅", label: "Plan" },
    { id: "library", icon: "📚", label: "Library" },
    { id: "progress", icon: "📊", label: "Progress" },
    { id: "profile", icon: "👶", label: "Profile" },
  ];

  const handleCreateProfile = (data) => {
    setChild(data);
    const plan = generatePlan(data);
    setWeekPlan(plan);
    setScreen("home");
  };

  const logActivity = (actId, date, data) => {
    setLogs(prev => ({ ...prev, [`${actId}-${date}`]: data }));
  };

  const toggleFav = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f!==id) : [...prev, id]);
  };

  return (
    <div style={s.app}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet" />
      <Header child={child} screen={screen} setScreen={setScreen} />
      <div style={s.content}>
        {screen === "setup" && <SetupScreen onCreate={handleCreateProfile} />}
        {screen === "home" && <HomeScreen child={child} weekPlan={weekPlan} setScreen={setScreen} setActiveDay={setActiveDay} logs={logs} />}
        {screen === "plan" && <PlanScreen weekPlan={weekPlan} child={child} logs={logs} setActiveActivity={setActiveActivity} setScreen={setScreen} setActiveDay={setActiveDay} activeDay={activeDay} />}
        {screen === "activity" && activeActivity && <ActivityScreen activity={activeActivity} logs={logs} logActivity={logActivity} setScreen={setScreen} />}
        {screen === "library" && <LibraryScreen favorites={favorites} toggleFav={toggleFav} setActiveActivity={setActiveActivity} setScreen={setScreen} />}
        {screen === "progress" && <ProgressScreen logs={logs} weekPlan={weekPlan} child={child} />}
        {screen === "profile" && <ProfileScreen child={child} setScreen={setScreen} />}
      </div>
      {screen !== "setup" && screen !== "activity" && (
        <nav style={s.nav}>
          {nav.map(n => (
            <button key={n.id} style={s.navBtn(screen===n.id)} onClick={() => setScreen(n.id)}>
              <span style={{ fontSize: 20 }}>{n.icon}</span>
              <span style={s.navLabel}>{n.label}</span>
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}

// ─── Header ────────────────────────────────────────────────────────────────
function Header({ child, screen, setScreen }) {
  const titles = { home:"Today's Plan", plan:"Weekly Plan", library:"Activity Library", progress:"Progress", profile:"Child Profile", setup:"Create Profile", activity:"Activity" };
  return (
    <div style={s.header}>
      <div>
        <div style={s.headerTitle}>🌟 TherapyBuddy</div>
        <div style={s.headerSub}>{titles[screen] || "Therapy Support App"}</div>
      </div>
      {child && screen !== "setup" && (
        <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 12, padding: "6px 12px", fontSize: 12, fontWeight: 700, color: "#fff" }}>
          {child.name}, {child.age}y
        </div>
      )}
    </div>
  );
}

// ─── Setup Screen ──────────────────────────────────────────────────────────
function SetupScreen({ onCreate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", age: "", gender: "", diagnosis: "", isaa: "" });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const valid1 = form.name && form.age && form.gender;
  const valid2 = form.isaa !== "" && Number(form.isaa) >= 0 && Number(form.isaa) <= 153;

  const submit = () => {
    onCreate({ ...form, age: Number(form.age), isaa: Number(form.isaa) });
  };

  const severity = form.isaa !== "" ? getSeverity(Number(form.isaa)) : null;
  const sevColor = { Mild: "#22c55e", Moderate: "#f59e0b", Severe: "#ef4444" };

  return (
    <div>
      <div style={{ textAlign: "center", padding: "20px 0 16px" }}>
        <div style={{ fontSize: 60 }}>👶</div>
        <h2 style={{ fontSize: 22, fontWeight: 900, color: "#1e293b", margin: "8px 0 4px" }}>Child Profile Setup</h2>
        <p style={{ fontSize: 14, color: "#6b7280", margin: 0 }}>Step {step} of 2</p>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginTop: 10 }}>
          {[1,2].map(i => <div key={i} style={{ width: 40, height: 5, borderRadius: 3, background: i <= step ? "#3b82f6" : "#e5e7eb", transition: "all 0.3s" }} />)}
        </div>
      </div>

      {step === 1 && (
        <div style={s.card}>
          <div style={s.cardTitle}>Child Information</div>
          <div style={{ marginTop: 16 }}>
            <label style={s.label}>Child's Name *</label>
            <input style={s.input} placeholder="e.g. Arjun" value={form.name} onChange={e => set("name", e.target.value)} />
          </div>
          <div style={{ marginTop: 14 }}>
            <label style={s.label}>Age (years) *</label>
            <input style={s.input} type="number" min={2} max={10} placeholder="2–10" value={form.age} onChange={e => set("age", e.target.value)} />
          </div>
          <div style={{ marginTop: 14 }}>
            <label style={s.label}>Gender *</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["Boy","Girl","Other"].map(g => (
                <button key={g} style={s.pill(form.gender===g)} onClick={() => set("gender", g)}>{g}</button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <label style={s.label}>Diagnosis (optional)</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {["Autism","Speech Delay","Developmental Delay","Motor Delay","Other"].map(d => (
                <button key={d} style={s.pill(form.diagnosis===d)} onClick={() => set("diagnosis", form.diagnosis===d ? "" : d)}>{d}</button>
              ))}
            </div>
          </div>
          <button style={s.btn("#3b82f6")} disabled={!valid1} onClick={() => setStep(2)}>
            Next →
          </button>
        </div>
      )}

      {step === 2 && (
        <div>
          <div style={s.card}>
            <div style={s.cardTitle}>ISAA Assessment Score</div>
            <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 16, lineHeight: 1.5 }}>
              The Indian Scale for Assessment of Autism (ISAA) helps personalize your child's therapy plan. Enter the score from your therapist's assessment.
            </p>
            <div style={{ background: "#f0f9ff", borderRadius: 14, padding: 14, marginBottom: 16 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 8 }}>Score Ranges:</div>
              {[["0–53","Mild","#22c55e"],["54–106","Moderate","#f59e0b"],["107–153","Severe","#ef4444"]].map(([r,l,c]) => (
                <div key={r} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: c, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "#374151" }}><b>{r}</b> → {l}</span>
                </div>
              ))}
            </div>
            <label style={s.label}>Enter ISAA Score (0–153) *</label>
            <input style={{ ...s.input, fontSize: 24, fontWeight: 800, textAlign: "center", color: "#1e293b" }}
              type="number" min={0} max={153} placeholder="0" value={form.isaa} onChange={e => set("isaa", e.target.value)} />
            {severity && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 12, padding: 12, background: sevColor[severity]+"15", borderRadius: 12 }}>
                <span style={{ fontSize: 20 }}>{severity==="Mild"?"🟢":severity==="Moderate"?"🟡":"🔴"}</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: sevColor[severity] }}>{severity} Severity</span>
              </div>
            )}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button style={{ ...s.btn("#6b7280", true), flex: 1 }} onClick={() => setStep(1)}>← Back</button>
            <button style={{ ...s.btn("#3b82f6"), flex: 2 }} disabled={!valid2} onClick={submit}>
              Generate Plan 🎉
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Home Screen ───────────────────────────────────────────────────────────
function HomeScreen({ child, weekPlan, setScreen, setActiveDay, logs }) {
  const today = new Date().toLocaleDateString("en-US",{weekday:"long"});
  const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const todayName = days.find(d => today.includes(d)) || "Monday";

  if (!child) return (
    <div style={{ textAlign: "center", paddingTop: 60 }}>
      <div style={{ fontSize: 80 }}>🌟</div>
      <h2 style={{ fontWeight: 900, color: "#1e293b", fontSize: 22 }}>Welcome to TherapyBuddy!</h2>
      <p style={{ color: "#6b7280", fontSize: 15, lineHeight: 1.6 }}>Create your child's profile to get a personalized therapy plan.</p>
      <button style={{ ...s.btn("#3b82f6"), marginTop: 20 }} onClick={() => setScreen("setup")}>Get Started 🚀</button>
    </div>
  );

  const todayActs = weekPlan?.[todayName] || [];
  const totalToday = todayActs.length;
  const todayDate = new Date().toISOString().split("T")[0];
  const doneToday = todayActs.filter(a => logs[`${a.id}-${todayDate}`]?.status === "Completed Successfully").length;
  const severity = getSeverity(child.isaa);
  const sevColor = { Mild: "#22c55e", Moderate: "#f59e0b", Severe: "#ef4444" };

  // weekly stats
  const weekTotal = weekPlan ? Object.values(weekPlan).flat().length : 0;
  const weekDone = weekPlan ? Object.entries(logs).filter(([k,v]) => v.status === "Completed Successfully").length : 0;

  return (
    <div>
      {/* Welcome card */}
      <div style={{ background: "linear-gradient(135deg, #3b82f6, #8b5cf6)", borderRadius: 24, padding: 20, marginBottom: 16, color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -20, top: -20, fontSize: 100, opacity: 0.15 }}>⭐</div>
        <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.8 }}>Good {new Date().getHours()<12?"Morning":"Afternoon"}!</div>
        <h2 style={{ fontSize: 22, fontWeight: 900, margin: "4px 0 2px" }}>Hi, {child.name}'s family 👋</h2>
        <div style={{ fontSize: 13, opacity: 0.85 }}>
          <span style={{ background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: "2px 8px", marginRight: 6 }}>{severity} Severity</span>
          <span style={{ background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: "2px 8px" }}>ISAA: {child.isaa}</span>
        </div>
        <div style={{ marginTop: 14, background: "rgba(255,255,255,0.15)", borderRadius: 14, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 900 }}>{doneToday}/{totalToday}</div>
            <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 700 }}>TODAY</div>
          </div>
          <div style={{ width: 1, height: 30, background: "rgba(255,255,255,0.3)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 900 }}>{weekDone}/{weekTotal}</div>
            <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 700 }}>THIS WEEK</div>
          </div>
          <div style={{ width: 1, height: 30, background: "rgba(255,255,255,0.3)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 24, fontWeight: 900 }}>{weekTotal>0?Math.round(weekDone/weekTotal*100):0}%</div>
            <div style={{ fontSize: 10, opacity: 0.8, fontWeight: 700 }}>RATE</div>
          </div>
        </div>
      </div>

      {/* Today's activities */}
      <div style={s.sectionTitle}>📅 Today — {todayName}</div>
      {todayActs.map(act => {
        const dc = DOMAIN_COLORS[act.domain] || { bg: "#f3f4f6", accent: "#6b7280", icon: "📌" };
        const logged = logs[`${act.id}-${todayDate}`];
        return (
          <div key={act.id} style={{ background: "#fff", borderRadius: 18, padding: 16, marginBottom: 10, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 14, cursor: "pointer" }}
            onClick={() => { setScreen("activity"); }}>
            <div style={{ width: 50, height: 50, borderRadius: 14, background: dc.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
              {dc.icon}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#1e293b", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{act.name}</div>
              <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{act.domain} · {act.duration} min</div>
            </div>
            {logged ? (
              <div style={{ fontSize: 22 }}>{logged.status === "Completed Successfully" ? "✅" : logged.status === "Completed With Help" ? "🤝" : "❌"}</div>
            ) : (
              <div style={{ background: dc.bg, color: dc.accent, borderRadius: 10, padding: "6px 12px", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>Start</div>
            )}
          </div>
        );
      })}

      {/* Quick actions */}
      <div style={s.sectionTitle}>⚡ Quick Actions</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          { icon: "📅", label: "View Weekly Plan", color: "#3b82f6", screen: "plan" },
          { icon: "📚", label: "Browse Activities", color: "#8b5cf6", screen: "library" },
          { icon: "📊", label: "See Progress", color: "#22c55e", screen: "progress" },
          { icon: "👶", label: "Child Profile", color: "#f59e0b", screen: "profile" },
        ].map(q => (
          <button key={q.screen} style={{ background: q.color+"12", border: `2px solid ${q.color}30`, borderRadius: 16, padding: "16px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontFamily: "inherit" }} onClick={() => setScreen(q.screen)}>
            <span style={{ fontSize: 24 }}>{q.icon}</span>
            <span style={{ fontSize: 13, fontWeight: 800, color: q.color, lineHeight: 1.2 }}>{q.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Plan Screen ───────────────────────────────────────────────────────────
function PlanScreen({ weekPlan, child, logs, setActiveActivity, setScreen, activeDay, setActiveDay }) {
  const [selDay, setSelDay] = useState(activeDay || "Monday");
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  const fullDays = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
  const todayDate = new Date().toISOString().split("T")[0];

  if (!weekPlan) return <div style={{ textAlign: "center", paddingTop: 60 }}><div style={{ fontSize: 60 }}>📅</div><p style={{ color: "#6b7280" }}>Create a profile to see your weekly plan.</p><button style={s.btn("#3b82f6")} onClick={() => setScreen("setup")}>Create Profile</button></div>;

  const dayActs = weekPlan[selDay] || [];

  return (
    <div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 16 }}>
        {days.map((d,i) => {
          const full = fullDays[i];
          const acts = weekPlan[full] || [];
          const done = acts.filter(a => logs[`${a.id}-${todayDate}`]?.status === "Completed Successfully").length;
          const active = selDay === full;
          return (
            <button key={d} style={{ ...s.pill(active), flexShrink: 0, minWidth: 52, display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 10px" }} onClick={() => setSelDay(full)}>
              <span style={{ fontSize: 12 }}>{d}</span>
              {done > 0 && <span style={{ fontSize: 9, marginTop: 2 }}>✅{done}</span>}
            </button>
          );
        })}
      </div>

      <div style={{ ...s.card, background: "linear-gradient(135deg, #eff6ff, #f0fdf4)", marginBottom: 16 }}>
        <div style={{ fontSize: 18, fontWeight: 900, color: "#1e293b" }}>{selDay}</div>
        <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>{dayActs.length} activities · {dayActs.reduce((sum,a)=>sum+a.duration,0)} minutes total</div>
      </div>

      {dayActs.map((act, idx) => {
        const dc = DOMAIN_COLORS[act.domain] || { bg: "#f3f4f6", accent: "#6b7280", icon: "📌" };
        const logged = logs[`${act.id}-${todayDate}`];
        return (
          <div key={act.id} style={{ background: "#fff", borderRadius: 20, padding: 16, marginBottom: 12, boxShadow: "0 2px 14px rgba(0,0,0,0.07)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: dc.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                {dc.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#1e293b" }}>{act.name}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{act.domain}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                  <span style={s.chip(dc.accent)}>{act.difficulty}</span>
                  <span style={s.chip("#6b7280")}>{act.duration} min</span>
                  <span style={s.chip("#3b82f6")}>Age {act.ageMin}–{act.ageMax}</span>
                </div>
              </div>
              {logged && <div style={{ fontSize: 22 }}>{logged.status === "Completed Successfully" ? "✅" : "🤝"}</div>}
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
              <button style={{ ...s.btn(dc.accent), flex: 2, marginTop: 0, padding: "11px 16px", fontSize: 13 }}
                onClick={() => { setActiveActivity(act); setScreen("activity"); }}>
                {logged ? "View Again" : "▶ Start Activity"}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── Activity Screen ───────────────────────────────────────────────────────
function ActivityScreen({ activity: act, logs, logActivity, setScreen }) {
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState("");
  const [rating, setRating] = useState(0);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);
  const todayDate = new Date().toISOString().split("T")[0];
  const existing = logs[`${act.id}-${todayDate}`];
  const dc = DOMAIN_COLORS[act.domain] || { bg: "#f3f4f6", accent: "#6b7280", icon: "📌" };

  const save = () => {
    logActivity(act.id, todayDate, { status, rating, note, timestamp: new Date().toISOString() });
    setSaved(true);
    setTimeout(() => setScreen("plan"), 1200);
  };

  return (
    <div>
      <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 16, fontWeight: 700, color: "#3b82f6", marginBottom: 12, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4 }}
        onClick={() => setScreen("plan")}>
        ← Back to Plan
      </button>

      {/* Activity header */}
      <div style={{ background: `linear-gradient(135deg, ${dc.accent}, ${dc.accent}99)`, borderRadius: 24, padding: 20, color: "#fff", marginBottom: 16 }}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>{dc.icon}</div>
        <h2 style={{ fontSize: 20, fontWeight: 900, margin: "0 0 6px" }}>{act.name}</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>{act.domain}</span>
          <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>{act.duration} min</span>
          <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700 }}>{act.difficulty}</span>
        </div>
      </div>

      {/* Info cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
        {[
          { label: "Purpose", value: act.purpose, icon: "🎯" },
          { label: "Materials", value: act.materials, icon: "🛠️" },
        ].map(i => (
          <div key={i.label} style={s.card}>
            <div style={{ fontSize: 18 }}>{i.icon}</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "#6b7280", marginTop: 4 }}>{i.label}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#1e293b", marginTop: 4, lineHeight: 1.4 }}>{i.value}</div>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div style={s.card}>
        <div style={{ ...s.cardTitle, marginBottom: 14 }}>📋 Instructions</div>
        {act.instructions.map((inst, i) => (
          <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "flex-start" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: i <= step ? dc.accent : "#e5e7eb", color: i <= step ? "#fff" : "#9ca3af", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, flexShrink: 0, transition: "all 0.3s" }}>
              {i+1}
            </div>
            <div style={{ fontSize: 14, color: i <= step ? "#1e293b" : "#9ca3af", lineHeight: 1.5, paddingTop: 4, fontWeight: i === step ? 700 : 400, transition: "all 0.3s" }}>
              {inst}
            </div>
          </div>
        ))}
        <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
          <button style={{ ...s.btn("#6b7280", true), flex: 1, marginTop: 0, padding: "10px 14px", fontSize: 13 }} disabled={step===0} onClick={() => setStep(p=>p-1)}>← Prev</button>
          <button style={{ ...s.btn(dc.accent), flex: 1, marginTop: 0, padding: "10px 14px", fontSize: 13 }} disabled={step>=act.instructions.length-1} onClick={() => setStep(p=>p+1)}>Next →</button>
        </div>
      </div>

      {/* Success criteria */}
      <div style={{ background: "#f0fdf4", borderRadius: 16, padding: 14, marginBottom: 14, border: "2px solid #bbf7d0" }}>
        <div style={{ fontWeight: 800, fontSize: 14, color: "#16a34a", marginBottom: 4 }}>✅ Success Criteria</div>
        <div style={{ fontSize: 13, color: "#15803d", lineHeight: 1.5 }}>{act.success}</div>
      </div>

      {/* Log result */}
      {!saved ? (
        <div style={s.card}>
          <div style={s.cardTitle}>📝 Log Today's Result</div>
          <div style={{ marginTop: 14 }}>
            <div style={s.label}>How did it go?</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { v: "Completed Successfully", icon: "✅", color: "#22c55e" },
                { v: "Completed With Help", icon: "🤝", color: "#f59e0b" },
                { v: "Could Not Complete", icon: "❌", color: "#ef4444" },
              ].map(opt => (
                <button key={opt.v} style={{ background: status===opt.v ? opt.color+"15" : "#f8fafc", border: `2px solid ${status===opt.v ? opt.color : "#e5e7eb"}`, borderRadius: 14, padding: "12px 16px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontFamily: "inherit", textAlign: "left", transition: "all 0.2s" }}
                  onClick={() => setStatus(opt.v)}>
                  <span style={{ fontSize: 20 }}>{opt.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: status===opt.v ? opt.color : "#374151" }}>{opt.v}</span>
                </button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <div style={s.label}>Performance Rating ⭐</div>
            <div style={{ display: "flex", gap: 8 }}>
              {[1,2,3,4,5].map(r => (
                <button key={r} style={{ fontSize: 28, background: "none", border: "none", cursor: "pointer", opacity: r<=rating ? 1 : 0.3, transition: "all 0.2s" }} onClick={() => setRating(r)}>⭐</button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <div style={s.label}>Notes (optional)</div>
            <textarea style={{ ...s.input, height: 80, resize: "none" }} placeholder="e.g. Child said 'apple' clearly today!" value={note} onChange={e => setNote(e.target.value)} />
          </div>
          <button style={{ ...s.btn("#3b82f6"), opacity: status && rating ? 1 : 0.5 }} disabled={!status || !rating} onClick={save}>
            Save Progress ✨
          </button>
        </div>
      ) : (
        <div style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)", borderRadius: 20, padding: 24, textAlign: "center", color: "#fff" }}>
          <div style={{ fontSize: 48 }}>🎉</div>
          <div style={{ fontSize: 18, fontWeight: 900 }}>Great job!</div>
          <div style={{ fontSize: 14, opacity: 0.9 }}>Progress saved!</div>
        </div>
      )}
    </div>
  );
}

// ─── Library Screen ─────────────────────────────────────────────────────────
function LibraryScreen({ favorites, toggleFav, setActiveActivity, setScreen }) {
  const [search, setSearch] = useState("");
  const [domainFilter, setDomainFilter] = useState("All");
  const [diffFilter, setDiffFilter] = useState("All");
  const [showFavs, setShowFavs] = useState(false);

  const filtered = ACTIVITIES.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.domain.toLowerCase().includes(search.toLowerCase());
    const matchDomain = domainFilter === "All" || a.domain === domainFilter;
    const matchDiff = diffFilter === "All" || a.difficulty === diffFilter;
    const matchFav = !showFavs || favorites.includes(a.id);
    return matchSearch && matchDomain && matchDiff && matchFav;
  });

  return (
    <div>
      <div style={{ background: "#fff", borderRadius: 16, padding: "10px 14px", marginBottom: 14, boxShadow: "0 2px 10px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 18 }}>🔍</span>
        <input style={{ border: "none", outline: "none", fontSize: 15, fontFamily: "inherit", flex: 1, background: "none" }}
          placeholder="Search activities..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8, marginBottom: 10 }}>
        {["All", ...DOMAINS].map(d => (
          <button key={d} style={{ ...s.pill(domainFilter===d), flexShrink: 0, fontSize: 12, padding: "7px 14px" }} onClick={() => setDomainFilter(d)}>
            {d !== "All" ? (DOMAIN_ICONS[d]||"") + " " : ""}{d === "All" ? "All" : d.split(" ")[0]}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
        {["All",...DIFFICULTIES].map(d => (
          <button key={d} style={{ ...s.pill(diffFilter===d, "#8b5cf6"), flexShrink: 0, fontSize: 12, padding: "6px 12px" }} onClick={() => setDiffFilter(d)}>{d}</button>
        ))}
        <button style={{ ...s.pill(showFavs, "#ef4444"), flexShrink: 0, fontSize: 12, padding: "6px 12px" }} onClick={() => setShowFavs(p=>!p)}>❤️ Favorites</button>
      </div>

      <div style={{ fontSize: 12, color: "#9ca3af", fontWeight: 700, marginBottom: 10 }}>{filtered.length} activities</div>

      {filtered.map(act => {
        const dc = DOMAIN_COLORS[act.domain] || { bg: "#f3f4f6", accent: "#6b7280", icon: "📌" };
        const isFav = favorites.includes(act.id);
        return (
          <div key={act.id} style={{ background: "#fff", borderRadius: 18, padding: 16, marginBottom: 10, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: dc.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                {dc.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 15, color: "#1e293b" }}>{act.name}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{act.domain}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                  <span style={s.chip(dc.accent)}>{act.difficulty}</span>
                  <span style={s.chip("#6b7280")}>{act.duration} min</span>
                  <span style={s.chip("#3b82f6")}>Age {act.ageMin}–{act.ageMax}</span>
                </div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 22 }} onClick={() => toggleFav(act.id)}>
                {isFav ? "❤️" : "🤍"}
              </button>
            </div>
            <p style={{ fontSize: 13, color: "#6b7280", margin: "10px 0 12px", lineHeight: 1.5 }}>{act.purpose}</p>
            <button style={{ ...s.btn(dc.accent), marginTop: 0, padding: "11px 16px", fontSize: 13 }}
              onClick={() => { setActiveActivity(act); setScreen("activity"); }}>
              ▶ Open Activity
            </button>
          </div>
        );
      })}
    </div>
  );
}

// ─── Progress Screen ────────────────────────────────────────────────────────
function ProgressScreen({ logs, weekPlan, child }) {
  if (!child || !weekPlan) return (
    <div style={{ textAlign: "center", paddingTop: 60 }}>
      <div style={{ fontSize: 60 }}>📊</div>
      <p style={{ color: "#6b7280" }}>Create a profile and log activities to see progress.</p>
    </div>
  );

  const allActs = weekPlan ? Object.values(weekPlan).flat() : [];
  const totalActs = allActs.length;
  const logEntries = Object.entries(logs);
  const completed = logEntries.filter(([,v]) => v.status === "Completed Successfully").length;
  const withHelp = logEntries.filter(([,v]) => v.status === "Completed With Help").length;
  const couldNot = logEntries.filter(([,v]) => v.status === "Could Not Complete").length;
  const totalLogged = logEntries.length;
  const pct = totalActs > 0 ? Math.round(completed / totalActs * 100) : 0;

  // domain breakdown
  const domainStats = {};
  DOMAINS.forEach(d => {
    const dActs = allActs.filter(a => a.domain === d);
    const dLogged = logEntries.filter(([k,v]) => {
      const actId = Number(k.split("-")[0]);
      return dActs.some(a => a.id === actId) && v.status === "Completed Successfully";
    });
    if (dActs.length > 0) domainStats[d] = { total: dActs.length, done: dLogged.length };
  });

  // avg rating
  const ratings = logEntries.filter(([,v]) => v.rating).map(([,v]) => v.rating);
  const avgRating = ratings.length ? (ratings.reduce((a,b)=>a+b,0)/ratings.length).toFixed(1) : "–";

  // simulated weekly trend (for demo)
  const weeks = [
    { label: "Week 1", pct: Math.max(0, pct - 20) },
    { label: "Week 2", pct: Math.max(0, pct - 10) },
    { label: "This Week", pct },
  ];

  return (
    <div>
      {/* Summary */}
      <div style={{ background: "linear-gradient(135deg, #3b82f6, #6366f1)", borderRadius: 24, padding: 20, color: "#fff", marginBottom: 16 }}>
        <div style={{ fontSize: 13, fontWeight: 700, opacity: 0.8 }}>Overall Progress</div>
        <div style={{ fontSize: 48, fontWeight: 900, margin: "8px 0 4px" }}>{pct}%</div>
        <div style={{ fontSize: 13, opacity: 0.85 }}>{completed} of {totalActs} activities completed this week</div>
        <div style={{ marginTop: 14, background: "rgba(255,255,255,0.2)", borderRadius: 8, height: 12, overflow: "hidden" }}>
          <div style={{ ...s.progressFill(pct, "#fff"), background: "rgba(255,255,255,0.9)" }} />
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 16 }}>
        {[
          { label: "Completed", value: completed, icon: "✅", color: "#22c55e" },
          { label: "With Help", value: withHelp, icon: "🤝", color: "#f59e0b" },
          { label: "Avg Rating", value: avgRating, icon: "⭐", color: "#3b82f6" },
        ].map(s2 => (
          <div key={s2.label} style={{ background: "#fff", borderRadius: 16, padding: "14px 12px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 22 }}>{s2.icon}</div>
            <div style={{ fontSize: 22, fontWeight: 900, color: s2.color }}>{s2.value}</div>
            <div style={{ fontSize: 10, fontWeight: 700, color: "#9ca3af", marginTop: 2 }}>{s2.label}</div>
          </div>
        ))}
      </div>

      {/* Domain breakdown */}
      <div style={s.sectionTitle}>📈 Skill Domain Progress</div>
      <div style={s.card}>
        {Object.entries(domainStats).map(([domain, stat]) => {
          const dc = DOMAIN_COLORS[domain] || { accent: "#6b7280", icon: "📌" };
          const domPct = stat.total > 0 ? Math.round(stat.done / stat.total * 100) : 0;
          return (
            <div key={domain} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "#374151" }}>{dc.icon} {domain}</span>
                <span style={{ fontSize: 13, fontWeight: 800, color: dc.accent }}>{stat.done}/{stat.total}</span>
              </div>
              <div style={s.progressBar(domPct, dc.accent)}>
                <div style={s.progressFill(domPct, dc.accent)} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Weekly trend */}
      <div style={s.sectionTitle}>📅 Weekly Trend</div>
      <div style={s.card}>
        {weeks.map((w,i) => (
          <div key={w.label} style={{ marginBottom: i < weeks.length-1 ? 14 : 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#374151" }}>{w.label}</span>
              <span style={{ fontSize: 13, fontWeight: 800, color: "#3b82f6" }}>{w.pct}%</span>
            </div>
            <div style={s.progressBar(w.pct, "#3b82f6")}>
              <div style={s.progressFill(w.pct, "#3b82f6")} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent logs */}
      {logEntries.length > 0 && (
        <>
          <div style={s.sectionTitle}>📝 Recent Logs</div>
          <div style={s.card}>
            {logEntries.slice(-5).reverse().map(([key, log]) => {
              const actId = Number(key.split("-")[0]);
              const act = ACTIVITIES.find(a => a.id === actId);
              if (!act) return null;
              const dc = DOMAIN_COLORS[act.domain] || { accent: "#6b7280" };
              return (
                <div key={key} style={{ display: "flex", gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #f3f4f6" }}>
                  <div style={{ fontSize: 22 }}>{log.status==="Completed Successfully"?"✅":log.status==="Completed With Help"?"🤝":"❌"}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#1e293b" }}>{act.name}</div>
                    <div style={{ fontSize: 12, color: "#9ca3af" }}>{log.status} · {"⭐".repeat(log.rating||0)}</div>
                    {log.note && <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4, fontStyle: "italic" }}>"{log.note}"</div>}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Profile Screen ─────────────────────────────────────────────────────────
function ProfileScreen({ child, setScreen }) {
  if (!child) return (
    <div style={{ textAlign: "center", paddingTop: 60 }}>
      <div style={{ fontSize: 60 }}>👶</div>
      <p style={{ color: "#6b7280" }}>No profile created yet.</p>
      <button style={s.btn("#3b82f6")} onClick={() => setScreen("setup")}>Create Profile</button>
    </div>
  );

  const severity = getSeverity(child.isaa);
  const sevColor = { Mild: "#22c55e", Moderate: "#f59e0b", Severe: "#ef4444" };
  const sevIcon = { Mild: "🟢", Moderate: "🟡", Severe: "🔴" };

  return (
    <div>
      <div style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)", borderRadius: 24, padding: 24, color: "#fff", textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 64, marginBottom: 8 }}>👶</div>
        <h2 style={{ fontSize: 24, fontWeight: 900, margin: "0 0 4px" }}>{child.name}</h2>
        <div style={{ opacity: 0.85, fontSize: 15 }}>{child.age} years old · {child.gender}</div>
        {child.diagnosis && <div style={{ marginTop: 8, background: "rgba(255,255,255,0.2)", borderRadius: 10, padding: "6px 14px", display: "inline-block", fontSize: 13, fontWeight: 700 }}>{child.diagnosis}</div>}
      </div>

      <div style={s.card}>
        <div style={s.cardTitle}>ISAA Assessment</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
          <div>
            <div style={{ fontSize: 42, fontWeight: 900, color: "#1e293b" }}>{child.isaa}</div>
            <div style={{ fontSize: 12, color: "#9ca3af", fontWeight: 700 }}>Score (out of 153)</div>
          </div>
          <div style={{ background: sevColor[severity]+"15", borderRadius: 16, padding: "14px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 28 }}>{sevIcon[severity]}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: sevColor[severity], marginTop: 4 }}>{severity}</div>
            <div style={{ fontSize: 11, color: "#9ca3af", fontWeight: 700 }}>Severity</div>
          </div>
        </div>
        <div style={{ marginTop: 14, background: "#f8fafc", borderRadius: 12, padding: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#374151", marginBottom: 8 }}>Therapy Focus Areas</div>
          <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6 }}>
            {severity === "Mild" ? "Cognitive skills, language development, and social communication activities are prioritized." :
             severity === "Moderate" ? "Balanced mix of speech, motor, sensory, and social communication activities." :
             "Basic imitation, sensory regulation, and foundational motor development activities."}
          </div>
        </div>
      </div>

      <button style={s.btn("#ef4444", true)} onClick={() => setScreen("setup")}>
        ✏️ Update Profile
      </button>
    </div>
  );
}
