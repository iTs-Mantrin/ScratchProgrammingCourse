const Q = (q, o, a, e, b) => ({ q, o, a, e, b: b || null });

const MODULES = [
  {
    id: 'intro',
    icon: '🐱',
    title: 'Introduction to Scratch',
    color: '#ff8c1a',
    blurb: 'Meet the editor, sprites, the stage, and snap your first blocks together.',
    lessons: [
      {
        title: 'What is Scratch?',
        body: 'Scratch is a visual programming language made for learning to code. Instead of typing lines of text, you snap colorful blocks together like puzzle pieces to tell characters what to do.',
        bullets: ['Created by the Media Lab at MIT.', 'Free to use in any web browser at scratch.mit.edu.', 'You can make animations, stories, games, and art.'],
        tip: 'There is no wrong way to experiment — click a block and see what happens!'
      },
      {
        title: 'Meet the Editor',
        body: 'The Scratch editor has three main areas: the block palette on the left, the scripts area in the middle where you build code, and the stage on the right where your project comes alive.',
        bullets: ['Block Palette: pick blocks by category.', 'Scripts Area: drag and snap blocks into stacks.', 'Stage: watch your sprites perform.'],
        tip: 'Click the green flag above the stage to start your project.'
      },
      {
        title: 'Sprites and Costumes',
        body: 'A sprite is any character or object on the stage. Every sprite can have costumes (different looks), sounds, and its own set of scripts.',
        bullets: ['Click "Choose a Sprite" to add one from the library.', 'Paint a brand-new sprite with the paint tool.', 'Switch costumes to make a sprite appear to animate.'],
        tip: 'The cat is the default sprite — you can delete it or keep it as your mascot.'
      },
      {
        title: 'Your First Script',
        body: 'Scripts start with a yellow hat block. Snap "when green flag clicked" above "move 10 steps" and "say Hello! for 2 seconds", then press the green flag.',
        bullets: ['Hat blocks have a curved top and start scripts.', 'Stack blocks run from top to bottom.', 'Blocks snap together only where they fit.'],
        block: 'when ⚑ clicked → move 10 steps → say Hello! for 2 seconds',
        tip: 'Right-click a block and choose "Help" to learn exactly what it does.'
      },
      {
        title: 'Saving and Sharing',
        body: 'Give your project a name at the top and press Ctrl+S (or File → Save) to save it to your Scratch account. Use the backpack to move sprites and blocks between projects.',
        bullets: ['Projects are saved online as .sb3 files.', 'The backpack sits beside the stage.', 'Share your project so friends can play and remix it.'],
        tip: 'The red stop button stops every running script right away.'
      }
    ],
    questions: [
      Q('What is Scratch?', ['A text-based coding language', 'A visual block-based coding language made for learning', 'A drawing app only', 'A video game console'], 1, 'Scratch uses snap-together visual blocks so anyone can learn to code.'),
      Q('Who created Scratch?', ['Google', 'Microsoft', 'MIT Media Lab', 'Apple'], 2, 'Scratch was created by the Media Lab at the Massachusetts Institute of Technology.'),
      Q('What is the Stage in Scratch?', ['The area where sprites act out your project', 'The place where you type code', 'A menu of sounds', 'The save folder'], 0, 'The stage is the right-hand area that shows your sprites, backdrop, and action.'),
      Q('What is a sprite?', ['A character or object that can move and run scripts', 'A music note', 'A type of block', 'The green flag'], 0, 'A sprite is any character or object you place on the stage.'),
      Q('What does the green flag do?', ['Deletes all sprites', 'Starts scripts beginning with "when green flag clicked"', 'Saves the project', 'Turns off sound'], 1, 'Pressing the green flag triggers every script that starts with the green flag hat block.'),
      Q('What does the red stop button do?', ['Pauses one sprite', 'Stops all running scripts', 'Erases the stage', 'Restarts the computer'], 1, 'The red stop sign immediately stops every running script in the project.'),
      Q('What color are Motion blocks?', ['Blue', 'Purple', 'Yellow', 'Orange'], 0, 'Motion blocks are blue.'),
      Q('Which category does "say Hello!" belong to?', ['Motion', 'Looks', 'Events', 'Sensing'], 1, 'Say and think blocks are purple Looks blocks.'),
      Q('What is the Scratch backpack used for?', ['Carrying sprites and blocks between projects', 'Holding extra backpacks', 'Storing passwords', 'Drawing backgrounds'], 0, 'The backpack lets you save and reuse sprites, costumes, sounds, and scripts across projects.'),
      Q('How do you add a new sprite from the built-in library?', ['Type a new sprite name', 'Click "Choose a Sprite" and pick one', 'Press the green flag', 'Use the Pen blocks'], 1, 'The "Choose a Sprite" button (cat icon) opens the sprite library.'),
      Q('What is a script in Scratch?', ['A stack of connected blocks that runs when triggered', 'A written essay about your game', 'A type of costume', 'The name of the stage'], 0, 'A script is a stack of blocks that performs a task when its hat block is triggered.'),
      Q('Which block starts a script when you click a sprite?', ['when green flag clicked', 'when this sprite clicked', 'repeat 10', 'say Hello!'], 1, '"when this sprite clicked" is a yellow Events hat block.'),
      Q('Where is the block palette located?', ['On the left side of the editor', 'Inside the stage', 'At the bottom of the screen', 'In the backpack only'], 0, 'The block palette is on the left, organized by category.'),
      Q('What does the full-screen button do?', ['Expands the stage to fill the screen', 'Deletes the backdrop', 'Makes blocks bigger', 'Exits Scratch'], 0, 'Full-screen mode lets your project fill the whole browser window.'),
      Q('What file extension does a Scratch 3 project use?', ['.scratch', '.sb3', '.txt', '.png'], 1, 'Scratch 3 projects are saved as .sb3 files.')
    ]
  },
  {
    id: 'motion',
    icon: '🏃',
    title: 'Motion Blocks',
    color: '#4c97ff',
    blurb: 'Move, turn, glide, and zoom around the stage using coordinates.',
    lessons: [
      {
        title: 'Move and Turn',
        body: 'Blue Motion blocks control where a sprite goes. "move 10 steps" walks forward in the direction the sprite is facing, while "turn 15 degrees" rotates it clockwise.',
        bullets: ['move 10 steps travels 10 pixel-steps forward.', 'turn 15 degrees rotates clockwise to the right.', 'Use a negative number like turn -15 degrees to turn left.'],
        block: 'move 10 steps | turn 15 degrees',
        tip: 'Put "if on edge, bounce" inside a forever loop to make a sprite wander around the stage.'
      },
      {
        title: 'The Stage Coordinate Grid',
        body: 'The stage is a grid with (0, 0) right in the middle. X runs from -240 (left) to 240 (right), and Y runs from -180 (bottom) to 180 (top).',
        bullets: ['go to x: 100 y: 50 jumps straight to that exact spot.', 'change x by 10 slides right; negative slides left.', 'change y by 10 moves up; negative moves down.'],
        block: 'go to x: 0 y: 0',
        tip: 'Hover over the stage in the editor to see the x and y coordinates of your mouse.'
      },
      {
        title: 'Directions and Points',
        body: 'Directions are measured in degrees: 90 points right, 0 points up, -90 points left, and 180 points down.',
        bullets: ['point in direction 90 faces right.', 'point towards mouse-pointer makes the sprite follow your cursor.', 'point towards another sprite aims right at it.'],
        tip: 'A sprite starts facing 90 degrees (right) by default.'
      },
      {
        title: 'Glide Smoothly',
        body: '"glide 1 secs to x: 0 y: 0" smoothly slides a sprite to a position over time instead of teleporting instantly.',
        bullets: ['The number of seconds can be a decimal like 0.5.', 'Glide waits until the movement finishes before the next block runs.', 'Combine glide with a broadcast to animate scenes.'],
        block: 'glide 1 secs to x: 0 y: 0',
        tip: 'Use glide for gentle entrances and go to for instant resets.'
      },
      {
        title: 'Bounce and Follow',
        body: 'Motion blocks make games feel alive. "if on edge, bounce" reverses direction at the wall, and "go to [sprite]" sticks one sprite to another.',
        bullets: ['if on edge, bounce works with the current direction.', 'set x to 0 centers a sprite horizontally.', 'Use "go to mouse-pointer" to drag a paddle with the mouse.'],
        tip: 'In a catching game, put "go to mouse-pointer" inside forever for the bowl.'
      }
    ],
    questions: [
      Q('What color are Motion blocks?', ['Blue', 'Green', 'Yellow', 'Pink'], 0, 'Motion blocks are blue.'),
      Q('What does "move 10 steps" do?', ['Moves up 10 steps', 'Moves 10 steps in the direction the sprite faces', 'Turns 10 degrees', 'Teleports to x: 10'], 1, 'Move steps always travel forward along the sprite current direction.'),
      Q('What does "turn 15 degrees" do?', ['Turns counter-clockwise (left)', 'Turns clockwise (right)', 'Moves 15 steps', 'Changes size by 15%'], 1, 'Positive turn angles rotate clockwise; negative angles rotate counter-clockwise.'),
      Q('How do you make a sprite turn left (counter-clockwise)?', ['turn 15 degrees', 'turn -15 degrees', 'move -15 steps', 'point in direction 15'], 1, 'A negative turn angle rotates counter-clockwise.'),
      Q('Which block jumps a sprite to an exact x and y position?', ['glide 1 secs to x: 0 y: 0', 'go to x: 0 y: 0', 'change x by 0', 'if on edge, bounce'], 1, '"go to x: ... y: ..." teleports the sprite straight to those coordinates.'),
      Q('What is the smallest x coordinate on the Scratch stage?', ['0', '-180', '-240', '240'], 2, 'The stage spans x from -240 on the left to 240 on the right.'),
      Q('What is the largest y coordinate on the Scratch stage?', ['180', '240', '100', '360'], 0, 'The stage spans y from -180 at the bottom to 180 at the top.'),
      Q('Which direction does "point in direction 90" face?', ['Up', 'Down', 'Left', 'Right'], 3, 'In Scratch, 90 degrees points right, 0 up, -90 left, and 180 down.'),
      Q('What does "glide 1 secs to x: 0 y: 0" do?', ['Teleports instantly', 'Smoothly moves over 1 second', 'Rotates for 1 second', 'Waits 1 second without moving'], 1, 'Glide animates the movement over the given number of seconds.'),
      Q('What does "if on edge, bounce" do?', ['Deletes the sprite at the edge', 'Turns the sprite around when it touches the stage edge', 'Makes the sprite hide', 'Changes the backdrop'], 1, 'It reverses the sprite direction when it hits the edge of the stage.'),
      Q('What is the default direction of a new sprite?', ['0 (up)', '90 (right)', '180 (down)', '-90 (left)'], 1, 'New sprites start facing 90 degrees, which is right.'),
      Q('What does "change x by 10" do?', ['Moves 10 steps up', 'Moves 10 steps down', 'Moves 10 steps to the right', 'Turns 10 degrees'], 2, 'Increasing x moves the sprite horizontally toward the right side of the stage.'),
      Q('What does "set y to 0" do?', ['Places the sprite at the vertical middle of the stage', 'Places it at the far left', 'Hides the sprite', 'Resets the direction'], 0, 'y = 0 is the horizontal center line of the stage.'),
      Q('What does "point towards mouse-pointer" do?', ['Moves the sprite to the cursor', 'Turns the sprite to face the cursor', 'Makes the cursor disappear', 'Draws a line to the cursor'], 1, 'Point towards changes only the direction, not the position.'),
      Q('Which block moves a sprite to the same position as another sprite?', ['go to [Sprite1]', 'point towards [Sprite1]', 'change y by [Sprite1]', 'distance to [Sprite1]'], 0, 'The "go to [sprite]" option in the go to block matches another sprite position.')
    ]
  },
  {
    id: 'looks',
    icon: '🎭',
    title: 'Looks & Sound',
    color: '#9966ff',
    blurb: 'Talk, change costumes, add effects, and play sounds.',
    lessons: [
      {
        title: 'Speech and Thought Bubbles',
        body: 'Purple Looks blocks let your sprites talk. "say Hello!" keeps a speech bubble until another say block runs, while "say Hi! for 2 seconds" removes it automatically.',
        bullets: ['say shows a speech bubble.', 'think shows a cloud-shaped thought bubble.', 'Adding "for N seconds" makes the bubble disappear on its own.'],
        block: 'say Hello! for 2 seconds',
        tip: 'Use think bubbles for a character secret or a puzzle hint.'
      },
      {
        title: 'Costumes and Animation',
        body: 'Switching between costumes quickly creates animation. "switch costume to" picks one exactly, and "next costume" moves to the following costume in the list.',
        bullets: ['Put "next costume" in a repeat loop to animate walking.', 'Add a short wait between costume changes to slow it down.', 'Costumes live in the Costumes tab of a sprite.'],
        tip: 'A 2-costume walk cycle feels lively at about 0.1 seconds per frame.'
      },
      {
        title: 'Size, Layers, and Effects',
        body: 'You can resize sprites, bring them to the front, and apply color, fisheye, whirl, pixelate, mosaic, and brightness effects.',
        bullets: ['set size to 100 % restores the original size.', 'change size by 10 grows by 10 percent.', 'go to front layer fixes sprites hiding behind others.', 'clear graphic effects removes all effects.'],
        tip: 'Effects are great for spooky or magical moments — always clear them after!'
      },
      {
        title: 'Playing Sounds',
        body: 'Pink Sound blocks add audio. "play sound [pop]" starts the sound and immediately moves to the next block, while "play sound [pop] until done" waits for it to finish.',
        bullets: ['Add sounds in the Sounds tab.', 'stop all sounds silences everything.', 'change volume by -10 makes things quieter.'],
        block: 'play sound [pop] until done',
        tip: 'Use "play sound until done" for dialogue so lines do not overlap.'
      },
      {
        title: 'Volume and Pitch',
        body: 'Control loudness with set volume (0 to 100 %) and change the tone with pitch effects. Positive pitch makes sounds higher, negative makes them deeper.',
        bullets: ['set volume to 0 % mutes the sprite sounds.', 'change pitch effect by 10 raises the pitch.', 'Sound effects and music can be layered for atmosphere.'],
        tip: 'Reset pitch with "clear sound effects" after changing it.'
      }
    ],
    questions: [
      Q('Which block shows a speech bubble above a sprite?', ['think ...', 'say ...', 'play sound ...', 'show'], 1, 'The say block shows a speech bubble; think shows a thought bubble.'),
      Q('What does "think Hmm..." display?', ['A speech bubble', 'A thought bubble', 'A new backdrop', 'A variable'], 1, 'Think blocks create a cloud-shaped thought bubble.'),
      Q('What does "switch costume to [costume2]" do?', ['Adds a new sprite', 'Changes the sprite appearance', 'Deletes the sprite', 'Changes the stage color'], 1, 'Costumes are the different images a sprite can wear.'),
      Q('Which block cycles through costumes one by one?', ['next costume', 'next backdrop', 'change size by 10', 'go to front layer'], 0, '"next costume" advances to the following costume in the list.'),
      Q('What does "set size to 100 %" do?', ['Hides the sprite', 'Restores the original size', 'Makes the sprite 100 times bigger', 'Turns the sprite 100 degrees'], 1, '100 percent is the original costume size.'),
      Q('What does "change size by 10" do?', ['Makes the sprite 10 pixels taller', 'Grows the sprite by 10 percent', 'Shrinks the sprite by 10 percent', 'Moves 10 steps'], 1, 'Change size adjusts the size percentage by 10.'),
      Q('Which pair is correct?', ['show = invisible, hide = visible', 'show = visible, hide = invisible', 'show = bigger, hide = smaller', 'show = sound, hide = motion'], 1, 'Show makes the sprite visible and hide makes it invisible.'),
      Q('What does "go to front layer" do?', ['Moves the sprite to the top of the stage', 'Brings the sprite in front of other sprites', 'Sends the sprite to the front of the script', 'Turns up the volume'], 1, 'Front layer controls draw order so a sprite is not covered by others.'),
      Q('Which category does "change color effect by 25" belong to?', ['Sound', 'Looks', 'Events', 'Sensing'], 1, 'Graphic effects are purple Looks blocks.'),
      Q('What color are Sound blocks?', ['Pink / magenta', 'Blue', 'Teal', 'Yellow'], 0, 'Sound blocks are pink/magenta.'),
      Q('How is "play sound [pop]" different from "play sound [pop] until done"?', ['They are identical', 'Until done waits for the sound to finish before the next block', 'Until done mutes the sound', 'Play sound does not work on sprites'], 1, 'Without "until done", the script keeps running immediately while the sound plays.'),
      Q('Which block stops every sound playing in the project?', ['stop all', 'stop all sounds', 'hide', 'set volume to 0 %'], 1, '"stop all sounds" is a Sound block that silences all audio.'),
      Q('What does "set volume to 100 %" do?', ['Sets maximum loudness', 'Mutes all sound', 'Changes pitch', 'Deletes sounds'], 0, '100 percent is full volume; 0 percent is silent.'),
      Q('What does "change pitch effect by 10" do?', ['Makes the sound quieter', 'Makes the sound higher', 'Slows down the sprite', 'Adds an echo'], 1, 'Increasing pitch raises the tone of sounds played by that sprite.'),
      Q('How can you make a sprite appear to walk?', ['Repeat "next costume" with a short wait', 'Use "set volume" repeatedly', 'Use "pen down"', 'Broadcast a message once'], 0, 'Quickly alternating costumes creates simple animation.')
    ]
  },
  {
    id: 'events',
    icon: '⚑',
    title: 'Events',
    color: '#ffbf00',
    blurb: 'Trigger scripts with flags, keys, clicks, and messages between sprites.',
    lessons: [
      {
        title: 'Hat Blocks Start Everything',
        body: 'Yellow Events hat blocks have a curved top. A script only runs when its hat block event happens, such as pressing the green flag or a key.',
        bullets: ['when green flag clicked starts the game.', 'when [space] key pressed lets players jump or flap.', 'when this sprite clicked works like a button.'],
        block: 'when ⚑ clicked',
        tip: 'You can place several hat blocks above the same stack of blocks.'
      },
      {
        title: 'Keyboard and Mouse Events',
        body: 'Key events fire the moment a key is pressed down. For smooth continuous movement, use "key [arrow up] pressed?" inside a forever loop instead.',
        bullets: ['when [space] key pressed is great for one-time actions.', 'when this sprite clicked turns a sprite into a button.', 'when stage clicked reacts to clicking the background.'],
        tip: 'Use Sensing "key pressed?" for holding a key to move continuously.'
      },
      {
        title: 'Broadcasting Messages',
        body: 'Broadcasts let sprites talk to each other. One sprite sends "broadcast [level complete]" and every sprite with "when I receive [level complete]" runs its own script.',
        bullets: ['broadcast sends the message and keeps going.', 'broadcast and wait waits for all receivers to finish.', 'Messages can have any name you choose.'],
        block: 'broadcast [level complete]',
        tip: 'Create a new message from the dropdown in the broadcast block.'
      },
      {
        title: 'Stage and Backdrop Events',
        body: 'Events can also react to scene changes: "when backdrop switches to [level 2]" fires whenever the backdrop changes, which is perfect for switching levels.',
        bullets: ['when backdrop switches to ... organizes level scripts.', 'when this sprite clicked runs for mouse or touch clicks.'],
        tip: 'Keep one "when green flag clicked" script per sprite to reset game state.'
      },
      {
        title: 'Timer and Loudness Events',
        body: 'Scratch can trigger scripts from the built-in timer or microphone loudness, so you can build rhythm and voice-controlled games.',
        bullets: ['when timer > 10 fires once the timer passes ten seconds.', 'when loudness > 10 reacts to a clap or shout.', 'Reset the timer with Sensing blocks before starting.'],
        tip: 'Loudness events need microphone permission in the browser.'
      }
    ],
    questions: [
      Q('What color are Events blocks?', ['Yellow', 'Blue', 'Orange', 'Purple'], 0, 'Events blocks are yellow.'),
      Q('When does "when green flag clicked" run?', ['When the sprite is clicked', 'When the green flag above the stage is pressed', 'When the project is saved', 'When a key is released'], 1, 'The green flag hat block fires when you click the green flag.'),
      Q('Which block runs when the player presses the space bar?', ['when space key pressed', 'when green flag clicked', 'when backdrop switches', 'when I receive space'], 0, 'The "when [space] key pressed" hat block listens for that key.'),
      Q('Which hat block runs when you click directly on a sprite?', ['when stage clicked', 'when this sprite clicked', 'when timer > 0', 'when I receive click'], 1, '"when this sprite clicked" triggers on clicks on that sprite.'),
      Q('Which block listens for a message sent by another sprite?', ['broadcast [message]', 'when I receive [message]', 'say [message]', 'ask [message] and wait'], 1, '"when I receive [message]" is the receiver hat block for broadcasts.'),
      Q('How does "broadcast [go]" differ from "broadcast [go] and wait"?', ['And wait also deletes the sprite', 'And wait pauses the sender until receiver scripts finish', 'There is no difference', 'And wait only works on the stage'], 1, '"broadcast and wait" blocks the sending script until all receivers complete.'),
      Q('Can several sprites react to the same broadcast message?', ['No, only one sprite can receive it', 'Yes, every sprite with that receiver script runs', 'Only the stage can receive it', 'Only hidden sprites can receive it'], 1, 'A broadcast is heard by all sprites in the project.'),
      Q('What does "when stage clicked" respond to?', ['Clicking the green flag', 'Clicking an empty area of the stage/background', 'Clicking a block', 'Pressing Enter'], 1, 'It fires when the stage background is clicked, not a sprite on top of it.'),
      Q('Which event fires when the background picture changes?', ['when this sprite clicked', 'when backdrop switches to ...', 'when loudness > 10', 'when timer > 10'], 1, '"when backdrop switches to ..." helps organize scenes and levels.'),
      Q('What does "when loudness > 10" use?', ['The built-in timer', 'The microphone volume', 'The score variable', 'The mouse position'], 1, 'Loudness events listen to microphone input through the browser.'),
      Q('What does "when timer > 10" detect?', ['Ten key presses', 'Elapsed time of the Scratch timer passing 10 seconds', 'Ten clones', 'Ten sprites'], 1, 'The Scratch timer counts seconds until reset.'),
      Q('What is the name for a block with a curved top that starts a script?', ['Stack block', 'Reporter block', 'Hat block', 'C-block'], 2, 'Hat blocks are curved at the top and start scripts when their event occurs.'),
      Q('Can one sprite have more than one "when green flag clicked" script?', ['No, only one is allowed', 'Yes, and all of them start together', 'Only if the sprite is hidden', 'Only on the stage'], 1, 'Multiple scripts with the same hat block all run in parallel when the flag is clicked.'),
      Q('Why would you use a broadcast in a game?', ['To change a costume color', 'To tell other sprites that something happened, like "game over"', 'To save the project', 'To make a new sprite'], 1, 'Broadcasts coordinate actions across sprites without linking them together.'),
      Q('Which is a good trigger for a "Jump" action in a platformer?', ['when space key pressed', 'when green flag clicked', 'when backdrop switches', 'when loudness > 100'], 0, 'A single key press event is ideal for a one-time jump.')
    ]
  },
  {
    id: 'control',
    icon: '🔁',
    title: 'Control Blocks',
    color: '#ff8c1a',
    blurb: 'Loops, conditions, waits, and clones — the brain of every game.',
    lessons: [
      {
        title: 'Waiting and Repeating',
        body: 'Orange Control blocks organize when things happen. "wait 1 seconds" pauses a script, "repeat 10" runs blocks ten times, and "forever" keeps going until stopped.',
        bullets: ['repeat 10 is a C-shaped block that wraps the blocks inside it.', 'forever loops until you press stop or hit "stop all".', 'Nesting loops lets you build patterns.'],
        block: 'repeat 10 { move 10 steps }',
        tip: 'A forever loop with "move 10 steps" and "if on edge, bounce" makes a sprite roam.'
      },
      {
        title: 'Making Decisions with If',
        body: '"if <condition> then" runs its blocks only when the hexagonal condition is true. "if ... then ... else" gives you a second path when it is false.',
        bullets: ['if <touching [apple]> then change score by 1', 'if <score > 10> then broadcast [win] else wait 1 seconds', 'Conditions come from Sensing, Operators, and Variables.'],
        tip: 'Hexagonal blocks snap into the diamond-shaped slot in if blocks.'
      },
      {
        title: 'Wait Until and Repeat Until',
        body: '"wait until <>" freezes the script until a condition becomes true. "repeat until <>" keeps looping while a condition is false, then exits as soon as it becomes true.',
        bullets: ['repeat until <touching [goal]> is great for moving toward a target.', 'wait until <key [space] pressed?> pauses for player input.', 'Always make sure the condition can eventually change, or the script freezes.'],
        tip: 'Repeat until = keep going while false; stop when true.'
      },
      {
        title: 'Stopping Scripts',
        body: '"stop [this script]" ends only the current stack, while "stop [all]" ends every script in the whole project. "stop [other scripts in sprite]" leaves this one running.',
        bullets: ['Use "stop this script" to exit a loop cleanly.', 'Use "stop all" for a game-over state.'],
        tip: 'After "stop all", press the green flag to restart your project.'
      },
      {
        title: 'Clones',
        body: '"create clone of [myself]" copies a sprite at runtime. The clone runs "when I start as a clone" and can be removed with "delete this clone".',
        bullets: ['Clones are perfect for many falling apples or asteroids.', 'Hide the original sprite if it is only a template.', 'Local variables are copied separately for each clone.'],
        block: 'when I start as a clone → forever → change y by -5',
        tip: 'Always delete clones when they leave the stage so they do not pile up.'
      }
    ],
    questions: [
      Q('What color are Control blocks?', ['Orange', 'Blue', 'Yellow', 'Light blue'], 0, 'Control blocks are orange.'),
      Q('What does "wait 1 seconds" do?', ['Stops the whole project', 'Pauses the current script for 1 second', 'Repeats the next block once', 'Deletes a clone'], 1, 'Wait pauses that script before running the next block.'),
      Q('How many times does "repeat 10" run the blocks inside it?', ['1 time', '9 times', '10 times', 'Forever'], 2, 'Repeat runs its enclosed blocks exactly 10 times.'),
      Q('What does "forever" do?', ['Runs blocks once', 'Runs blocks until the script is stopped', 'Waits one second', 'Stops all scripts'], 1, 'Forever keeps looping until something stops the script.'),
      Q('When do the blocks inside "if <condition> then" run?', ['Always', 'Only when the condition is true', 'Only when the condition is false', 'Ten times'], 1, 'The if block executes its body only when the boolean condition is true.'),
      Q('In "if <condition> then else", when does the else branch run?', ['When the condition is true', 'When the condition is false', 'Always', 'Never'], 1, 'Else provides the fallback path for when the condition is false.'),
      Q('What does "wait until <touching [edge]>" do?', ['Stops immediately', 'Pauses until the sprite touches the edge', 'Repeats 10 times', 'Creates a clone'], 1, 'Wait until holds the script until the condition turns true.'),
      Q('When does "repeat until <score > 10>" stop looping?', ['When score is 10', 'When score becomes greater than 10', 'After 10 repeats', 'Right away'], 1, 'Repeat until keeps looping while the condition is false and stops once it is true.'),
      Q('What is the difference between "stop this script" and "stop all"?', ['They are the same', 'Stop this script affects only one stack; stop all ends the entire project', 'Stop all affects only one sprite', 'Stop this script deletes the sprite'], 1, 'Stop this script ends the current stack; stop all halts every script.'),
      Q('Which block creates a copy of a sprite during the game?', ['next costume', 'create clone of [myself]', 'duplicate backdrop', 'broadcast [copy]'], 1, 'Create clone spawns a live copy of the sprite at runtime.'),
      Q('Which hat block runs for every newly created clone?', ['when green flag clicked', 'when I start as a clone', 'when this sprite clicked', 'when I receive [clone]'], 1, '"when I start as a clone" is the starting script for each clone.'),
      Q('Which block removes the clone that is currently running?', ['delete this clone', 'hide', 'stop all', 'erase all'], 0, '"delete this clone" destroys the specific clone running that script.'),
      Q('If you put "repeat 4" inside "forever", what happens?', ['It runs 4 times total', 'The 4-step loop runs over and over without ending', 'It stops the script', 'It waits 4 seconds'], 1, 'Nesting a finite loop inside forever repeats that group endlessly.'),
      Q('Which category does "if on edge, bounce" belong to?', ['Control', 'Motion', 'Events', 'Looks'], 1, 'Despite being used in loops, "if on edge, bounce" is a blue Motion block.'),
      Q('How do you keep a sprite moving and bouncing off the walls continuously?', ['forever → move 10 steps → if on edge, bounce', 'repeat 10 → say Hi', 'wait 10 seconds → hide', 'broadcast [move]'], 0, 'A forever loop with move and bounce keeps the sprite traveling around the stage.')
    ]
  },
  {
    id: 'sensing',
    icon: '👀',
    title: 'Sensing Blocks',
    color: '#5cb1d6',
    blurb: 'Detect touches, keys, the mouse, the timer, and player answers.',
    lessons: [
      {
        title: 'Yes or No Questions',
        body: 'Light blue Sensing blocks ask questions about the world. Hexagonal blocks like "touching [mouse-pointer]?" report true or false and fit into if and repeat until slots.',
        bullets: ['touching [sprite or edge or mouse-pointer]?', 'touching color [color]? detects a specific color.', 'key [space] pressed? checks if a key is held right now.'],
        block: 'if <touching [edge]> then ...',
        tip: 'Use "mouse down?" to fire a laser or shoot while the mouse button is held.'
      },
      {
        title: 'Mouse and Keyboard Input',
        body: 'Sensing can read the mouse position and button state, which makes paddles, drag-and-drop, and drawing apps easy to build.',
        bullets: ['mouse x and mouse y report the cursor coordinates.', 'mouse down? is true while the button is pressed.', 'go to mouse-pointer inside forever makes a sprite follow the cursor.'],
        tip: 'Combine "mouse down?" with "create clone of [bullet]" for a shooter.'
      },
      {
        title: 'Asking the Player',
        body: '"ask [What is your name?] and wait" shows an input box on the stage. The player answer is stored in the "answer" reporter block.',
        bullets: ['Type the question into the ask block.', 'Use "answer" in say or if blocks right after.', 'Great for quizzes, name prompts, and guessing games.'],
        block: 'ask [Your name?] and wait → say (join [Hi ] (answer))',
        tip: 'Ask blocks work on both sprites and the stage.'
      },
      {
        title: 'Distance and Timer',
        body: '"distance to [mouse-pointer]" reports how many pixels away something is. "timer" counts seconds, and "reset timer" sets it back to zero.',
        bullets: ['distance to another sprite helps detect closeness without touching.', 'Set a countdown by storing a start value and comparing with timer.', 'days since 2000 counts calendar days since January 1, 2000.'],
        tip: 'Always "reset timer" at the start of a timed level.'
      },
      {
        title: 'Drag Mode and Loudness',
        body: '"set drag mode to [draggable]" lets the player move a sprite with the mouse, and "loudness" reports microphone volume from 0 to 100.',
        bullets: ['Drag mode options: not draggable, draggable, and only for this sprite.', 'loudness can power clap-controlled jump games.', 'The stage can also sense these values.'],
        tip: 'Set drag mode back to "not draggable" when a level ends.'
      }
    ],
    questions: [
      Q('What color are Sensing blocks?', ['Light blue', 'Dark blue', 'Purple', 'Green'], 0, 'Sensing blocks are light blue.'),
      Q('What does "touching [mouse-pointer]?" report?', ['The mouse x position', 'true or false', 'A number of steps', 'The sprite name'], 1, 'Hexagonal sensing blocks report boolean true/false values.'),
      Q('Which block checks whether a sprite touches a particular color?', ['touching color [color]?', 'color effect', 'distance to [color]', 'set pen color to [color]'], 0, '"touching color?" is a Sensing boolean block.'),
      Q('What does "distance to [mouse-pointer]" report?', ['True or false', 'The number of pixels to the target', 'The direction in degrees', 'The mouse button state'], 1, 'Distance reports the pixel gap between the sprite and the chosen target.'),
      Q('What does "ask [What is your name?] and wait" do?', ['Shows a speech bubble', 'Displays an input box and waits for the player to type', 'Changes the backdrop', 'Starts the timer'], 1, 'Ask prompts the player and pauses the script until they submit an answer.'),
      Q('Where is the text the player typed stored?', ['In the "answer" block', 'In the "say" block', 'In the backpack', 'In the backdrop name'], 0, 'The "answer" reporter holds the most recent typed response.'),
      Q('What does "key [space] pressed?" check?', ['Whether the space key is currently held down', 'Whether space was ever pressed', 'How many times space was pressed', 'The space bar color'], 0, 'It reports true only while that key is pressed right now.'),
      Q('When is "mouse down?" true?', ['When the mouse is on the stage', 'While the mouse button is held down', 'After clicking once forever', 'When the sprite is hidden'], 1, 'Mouse down reports true only while the button is pressed.'),
      Q('What does "mouse x" report?', ['The horizontal position of the cursor', 'The vertical position of the cursor', 'The sprite direction', 'The timer value'], 0, 'Mouse x is the cursor horizontal coordinate (-240 to 240).'),
      Q('What does the "timer" block report?', ['Seconds since the timer was last reset', 'Minutes since the computer started', 'Number of sprites', 'The current day'], 0, 'Timer counts elapsed seconds since project start or the last reset timer.'),
      Q('What does "reset timer" do?', ['Pauses the game', 'Sets the timer back to 0', 'Deletes all clones', 'Clears the stage'], 1, 'Reset timer restarts the count from zero.'),
      Q('What does "days since 2000" report?', ['Days left in the year', 'Days since January 1, 2000', 'Seconds since the green flag', 'Number of days the project was open'], 1, 'It counts calendar days since the start of the year 2000.'),
      Q('What shape are true/false boolean blocks?', ['Round ovals', 'Rectangular stacks', 'Hexagons (diamonds)', 'Hat shapes'], 2, 'Hexagonal blocks snap into hexagonal condition slots like if and repeat until.'),
      Q('What does "touching [edge]?" detect?', ['Another sprite named Edge', 'The border of the stage', 'The edge of a costume', 'The bottom of the block palette'], 1, 'Edge is a built-in target that means the boundary of the stage.'),
      Q('What does "set drag mode to [draggable]" allow?', ['The sprite to draw with the pen', 'The player to drag the sprite with the mouse', 'The sprite to clone itself', 'The sprite to play sounds'], 1, 'Draggable mode lets the user pick up and move the sprite directly on the stage.')
    ]
  },
  {
    id: 'operators',
    icon: '➕',
    title: 'Operators',
    color: '#3dc95c',
    blurb: 'Do math, compare values, join text, and combine conditions.',
    lessons: [
      {
        title: 'Math and Random Numbers',
        body: 'Green Operator blocks do arithmetic and generate random values. "pick random 1 to 10" returns any whole number from 1 through 10, including both ends.',
        bullets: ['+ add, - subtract, * multiply, / divide.', 'mod gives the remainder after division.', 'sqrt computes the square root; round rounds to the nearest whole number.'],
        block: 'pick random 1 to 10',
        tip: 'Use "pick random" for dice, enemy spawn positions, and surprise effects.'
      },
      {
        title: 'Comparing Values',
        body: 'Comparison blocks (<, =, >) are hexagonal and report true or false. Drop them into if blocks or repeat until loops to make decisions.',
        bullets: ['5 > 3 is true.', 'score = 10 checks for equality.', 'Chain comparisons with and, or, and not.'],
        tip: 'Use = (green equality block), not the = inside a "set" block, for comparisons.'
      },
      {
        title: 'Boolean Logic',
        body: '"and" is true only when both inputs are true. "or" is true when at least one is true. "not" flips true to false and false to true.',
        bullets: ['if <<touching edge> or <score = 0>> then ...', 'if <<key up pressed?> and <y < 150>> then ...', 'not <touching [enemy]> means "not touching the enemy".'],
        tip: 'Boolean logic is what makes game rules like "lose if touched AND not invincible" possible.'
      },
      {
        title: 'Working with Text',
        body: 'String operators let you combine and inspect words. "join [Hello ] [name]" glues two pieces of text together; "length of" counts characters including spaces.',
        bullets: ['join builds sentences from variables and text.', 'letter 1 of [Cat] is C — Scratch starts counting at 1.', 'contains lets you check if text includes a word.'],
        block: 'join [Score: ] (score)',
        tip: 'Always add a space in the first join input, like "Score: ", so words do not stick together.'
      },
      {
        title: 'Putting Operators Together',
        body: 'Operators nest inside each other like math expressions. For example, "((10 - 4) * 2)" evaluates the parentheses first, giving 12.',
        bullets: ['Reporter blocks can be dropped into almost any number or text slot.', 'Combine random with change y to make objects fall at varied speeds.', 'Use mod to check even/odd numbers: (n mod 2) = 0 means even.'],
        tip: 'Build big expressions step by step to avoid getting tangled.'
      }
    ],
    questions: [
      Q('What color are Operator blocks?', ['Green', 'Orange', 'Purple', 'Yellow'], 0, 'Operator blocks are green.'),
      Q('What shape are math operator blocks like + and -?', ['Hexagonal', 'Round ovals (reporters)', 'Hat shaped', 'C-shaped'], 1, 'Numeric and string operators are rounded reporter blocks.'),
      Q('What shape are comparison blocks like > and =?', ['Round ovals', 'Stack rectangles', 'Hexagonal (diamond)', 'Hat shaped'], 2, 'Comparisons report true/false, so they are hexagonal booleans.'),
      Q('What does "join [hello] [world]" produce?', ['hello world', 'helloworld', 'hello, world', 'true'], 1, 'Join concatenates the two inputs with nothing added between them.'),
      Q('What values can "pick random 1 to 10" return?', ['1 through 9 only', '2 through 9 only', '1 through 10 inclusive', '0 through 10'], 2, 'Both endpoints are included: any integer from 1 to 10.'),
      Q('What is 10 mod 3?', ['3', '1', '0', '4'], 1, 'mod gives the remainder: 10 divided by 3 leaves a remainder of 1.'),
      Q('What does "round 3.6" return?', ['3', '4', '3.6', '0'], 1, '3.6 rounds to the nearest whole number, 4.'),
      Q('What is sqrt of 16?', ['2', '4', '8', '16'], 1, 'The square root of 16 is 4.'),
      Q('Is "5 > 3" true or false?', ['True', 'False', 'Neither', 'It gives 2'], 0, '5 is greater than 3, so the comparison reports true.'),
      Q('When does "and" report true?', ['When either input is true', 'Only when both inputs are true', 'Only when both inputs are false', 'Always'], 1, 'And requires both boolean inputs to be true.'),
      Q('When does "or" report true?', ['Only when both are true', 'When at least one input is true', 'Only when both are false', 'Never'], 1, 'Or is true if one or both inputs are true.'),
      Q('What does "not <true>" report?', ['true', 'false', '1', '0'], 1, 'Not flips a boolean value, so not true is false.'),
      Q('What is "length of [Scratch]"?', ['6', '7', '8', '1'], 1, 'Scratch has 7 letters.'),
      Q('What is "letter 1 of [Cat]"?', ['C', 'a', 't', 'Cat'], 0, 'Scratch counts letters starting at 1, so letter 1 is C.'),
      Q('What is the value of (10 - 4) * 2?', ['2', '6', '12', '16'], 2, 'First 10 - 4 = 6, then 6 * 2 = 12.')
    ]
  },
  {
    id: 'variables',
    icon: '⭐',
    title: 'Variables & Score',
    color: '#ff8c1a',
    blurb: 'Remember numbers, keep score, and store lists of things.',
    lessons: [
      {
        title: 'What is a Variable?',
        body: 'A variable is a named box that stores a value, like a score or a player name. Its value can change while the project runs.',
        bullets: ['Click "Make a Variable" in the Variables category.', 'set [score] to 0 resets it to a starting value.', 'change [score] by 1 adds one point.'],
        block: 'set [score] to 0',
        tip: 'Always set score to 0 when the green flag is clicked so each new game starts fresh.'
      },
      {
        title: 'Showing and Hiding Variables',
        body: 'A variable can be displayed on the stage as a little readout, or hidden when you do not want players to see it.',
        bullets: ['show variable [score] displays it on the stage.', 'hide variable [score] removes the stage readout.', 'You can drag the readout to move it on the stage.'],
        tip: 'Hide variables like "livesLeft" if you want the game to be a surprise.'
      },
      {
        title: 'Global vs Sprite-Specific',
        body: 'When creating a variable you choose "For all sprites" (global, shared everywhere) or "For this sprite only" (each sprite and clone gets its own private copy).',
        bullets: ['Score is usually "For all sprites" so every sprite can add points.', 'A per-enemy health value should be "For this sprite only".', 'Sprite-only variables let clones have independent values.'],
        tip: 'If another sprite cannot see a variable, check whether it was made "For this sprite only".'
      },
      {
        title: 'Lists: Many Values in One Box',
        body: 'A list is an ordered collection of items. You can add, delete, replace, and look up items by their position, starting at 1.',
        bullets: ['add [apple] to [inventory] appends it to the end.', 'delete 1 of [inventory] removes the first item.', 'item 1 of [inventory] reports the first item.', 'length of [inventory] tells you how many items there are.'],
        block: 'add [apple] to [inventory]',
        tip: 'Lists are great for high scores, quiz questions, or backpack inventories.'
      },
      {
        title: 'Using Score in a Game',
        body: 'A classic game loop: reset score at the green flag, add points when collecting an item, and broadcast "game over" when a goal or life limit is reached.',
        bullets: ['if <score > 10> then broadcast [you win]', 'change [lives] by -1 when hit by an enemy.', 'Show a win message using the score variable in a join block.'],
        tip: 'Use clear names like score, lives, and level so your code is easy to read.'
      }
    ],
    questions: [
      Q('What color are Variables blocks?', ['Orange', 'Blue', 'Teal', 'Pink'], 0, 'Variables and Lists blocks are orange.'),
      Q('What does "set [score] to 0" do?', ['Adds 1 to score', 'Resets score to 0', 'Hides the sprite', 'Creates a list'], 1, 'Set assigns a new value, replacing whatever was stored.'),
      Q('What does "change [score] by 1" do?', ['Sets score to 1', 'Adds 1 to the current score', 'Deletes the score', 'Multiplies score by 1'], 1, 'Change adds the given amount (negative numbers subtract).'),
      Q('Which block displays a variable on the stage?', ['show variable [score]', 'say [score]', 'show', 'add [score] to [list]'], 0, 'Show variable puts a live readout of the variable on the stage.'),
      Q('Where do you create a new variable?', ['In the Motion category', 'In the Variables category with "Make a Variable"', 'In the backpack', 'On the stage'], 1, 'The Variables palette has the "Make a Variable" button.'),
      Q('What is the difference between "For all sprites" and "For this sprite only"?', ['One is slower', 'For all sprites is shared; For this sprite only gives each sprite/clone its own copy', 'They are identical', 'Only stages can use For all sprites'], 1, 'Global variables are shared project-wide; sprite-only variables are private per sprite and clone.'),
      Q('What does "change [score] by -1" do?', ['Adds 1', 'Subtracts 1', 'Sets score to -1 forever', 'Removes the variable'], 1, 'A negative change subtracts from the variable value.'),
      Q('Which block stores an ordered collection of many values?', ['A list', 'A costume', 'A broadcast', 'A backdrop'], 0, 'Lists hold multiple items in order.'),
      Q('What does "add [apple] to [inventory]" do?', ['Replaces the whole list with apple', 'Appends apple to the end of the list', 'Deletes apple', 'Creates a variable named apple'], 1, 'Add inserts the item at the end of the list.'),
      Q('What does "delete 1 of [inventory]" do?', ['Deletes the entire list', 'Removes the first item', 'Deletes item number 1 from the stage', 'Replaces item 1'], 1, 'Delete removes the item at the given position; 1 is the first item.'),
      Q('What does "item 1 of [inventory]" report?', ['The number of items', 'The first item in the list', 'The last item', 'true or false'], 1, 'List positions start at 1, so item 1 is the first item.'),
      Q('What does "length of [inventory]" report?', ['The first item', 'The number of items in the list', 'The last item', 'The average item'], 1, 'Length reports how many items the list contains.'),
      Q('What when should you usually "set [score] to 0"?', ['Only at the end of the project', 'When the green flag is clicked to start a new game', 'Never', 'Every single frame'], 1, 'Resetting at the green flag ensures each playthrough begins at zero.'),
      Q('How do you increase score when a sprite collects an apple?', ['if <touching [apple]> then change [score] by 1', 'set [score] to apple', 'broadcast [score]', 'hide variable [score]'], 0, 'Detect the touch, then add a point with change score by 1.'),
      Q('To let every sprite add to the same score, the score variable should be...', ['For this sprite only', 'For all sprites', 'A costume', 'A list item'], 1, 'A global (For all sprites) variable can be read and changed by every sprite.')
    ]
  },
  {
    id: 'pen',
    icon: '✏',
    title: 'Pen & Drawing',
    color: '#1fbd9f',
    blurb: 'Draw lines, stamp images, and code geometric art.',
    lessons: [
      {
        title: 'Pen Down, Pen Up',
        body: 'Teal Pen blocks turn a sprite into a pencil. "pen down" makes the sprite draw a trail wherever it moves; "pen up" stops drawing.',
        bullets: ['pen down starts leaving a colored trail.', 'pen up lifts the pencil so moving leaves no mark.', 'erase all clears every pen mark on the stage.'],
        block: 'pen down → move 100 steps → pen up',
        tip: 'Always "erase all" when the green flag is clicked to clear the previous drawing.'
      },
      {
        title: 'Colors and Sizes',
        body: 'Choose your pen color with "set pen color to" (using the color picker) and adjust thickness with "set pen size to" measured in pixels.',
        bullets: ['set pen size to 5 draws thick lines.', 'change pen color by 10 shifts along Scratch color spectrum.', 'change pen size by 1 thickens or thins the stroke.'],
        tip: 'Change pen color by a little each loop for rainbow art.'
      },
      {
        title: 'Drawing Shapes with Loops',
        body: 'Combine repeat loops with move and turn to draw perfect shapes. Four sides with 90-degree turns makes a square; three sides with 120-degree turns makes a triangle.',
        bullets: ['Square: repeat 4 { move 100 steps; turn 90 degrees }', 'Triangle: repeat 3 { move 100 steps; turn 120 degrees }', 'Circle: repeat 36 { move 10 steps; turn 10 degrees }'],
        tip: 'The exterior angles of any regular polygon add up to 360 degrees.'
      },
      {
        title: 'Stamp',
        body: '"stamp" prints a copy of the current sprite costume onto the stage without creating a new sprite. It is great for patterns and trails of stars or leaves.',
        bullets: ['Stamp uses the sprite current costume, size, and color effect.', 'Unlike pen lines, stamps show the whole picture.', 'Use erase all to clear stamps too.'],
        block: 'stamp',
        tip: 'Combine stamp with "next costume" to stamp alternating pictures.'
      },
      {
        title: 'Speed and "Run Without Screen Refresh"',
        body: 'Custom blocks in My Blocks can run without screen refresh, so a whole drawing appears instantly in one frame instead of slowly animating.',
        bullets: ['Without screen refresh makes pen art fast and crisp.', 'Turn pen down and up inside the custom block.', 'Use "pick random" for colorful generative art.'],
        tip: 'Try a forever loop that glides randomly with pen down to make spirograph patterns.'
      }
    ],
    questions: [
      Q('What color are Pen blocks?', ['Teal / dark green', 'Purple', 'Yellow', 'Pink'], 0, 'Pen blocks are teal (green-cyan).'),
      Q('What does "pen down" do?', ['Hides the sprite', 'Makes the sprite draw a trail when it moves', 'Erases drawings', 'Creates a clone'], 1, 'With the pen down, every movement draws a line.'),
      Q('What does "pen up" do?', ['Deletes the sprite', 'Stops the sprite from drawing', 'Clears the stage', 'Changes pen color'], 1, 'Pen up lifts the pen so movement leaves no trail.'),
      Q('Which block clears all pen drawings from the stage?', ['pen up', 'erase all', 'clear graphic effects', 'hide'], 1, '"erase all" wipes the pen layer clean.'),
      Q('Which block sets the color of the lines you draw?', ['set pen color to [color]', 'change size by 10', 'set volume to 100 %', 'switch backdrop'], 0, 'Set pen color picks the color used for drawing and stamping.'),
      Q('What does "set pen size to 5" do?', ['Draws 5 lines at once', 'Makes the pen stroke 5 pixels thick', 'Moves 5 steps', 'Waits 5 seconds'], 1, 'Pen size is the thickness of the drawn line in pixels.'),
      Q('What does "change pen color by 10" do?', ['Turns the pen off', 'Shifts the pen color along the color palette', 'Adds 10 pen blocks', 'Erases 10 lines'], 1, 'Change pen color shifts the hue value by the given amount.'),
      Q('What does "stamp" do?', ['Creates a new sprite', 'Prints the sprite costume onto the stage', 'Saves the project', 'Writes a variable value'], 1, 'Stamp draws an image of the sprite onto the pen layer without making a new sprite.'),
      Q('What happens if a sprite moves while the pen is down?', ['It draws a line along its path', 'It disappears', 'It bounces automatically', 'Nothing happens'], 0, 'Moving with pen down traces a line on the stage.'),
      Q('Which script draws a square?', ['repeat 4 { move 100 steps; turn 90 degrees }', 'repeat 3 { move 100 steps; turn 60 degrees }', 'repeat 4 { move 10 steps; say Hi }', 'forever { pen up }'], 0, 'Four equal sides with 90-degree turns close into a square.'),
      Q('What should you run when the green flag is clicked before drawing a new picture?', ['erase all', 'stop all sounds', 'hide variable', 'next costume'], 0, 'Erase all removes old pen marks so the new drawing starts clean.'),
      Q('What does "change pen size by 1" do?', ['Makes lines 1 pixel thicker', 'Moves 1 step', 'Turns 1 degree', 'Adds 1 clone'], 0, 'It increases the pen thickness by 1 pixel.'),
      Q('Does "stamp" add a new sprite to the sprite list?', ['Yes, every stamp is a sprite', 'No, it draws onto the pen layer', 'Only if the sprite is hidden', 'Only on the stage'], 1, 'Stamps are images on the pen layer, not separate sprites.'),
      Q('What shape comes from "repeat 3 { move 100 steps; turn 120 degrees }"?', ['A square', 'A triangle', 'A circle', 'A straight line'], 1, 'Three equal sides with 120-degree turns make an equilateral triangle.'),
      Q('Which My Blocks option makes a drawing block finish instantly in one frame?', ['run without screen refresh', 'make a variable', 'show variable', 'broadcast and wait'], 0, 'Run without screen refresh executes the whole custom block without animating each step.')
    ]
  },
  {
    id: 'myblocks',
    icon: '🧩',
    title: 'My Blocks & Cloning',
    color: '#9966ff',
    blurb: 'Create your own reusable blocks and spawn copies with clones.',
    lessons: [
      {
        title: 'Make Your Own Block',
        body: 'The My Blocks palette lets you define custom blocks (like functions). Build a stack once, name it "draw square", and reuse it anywhere by dropping the block into another script.',
        bullets: ['Click "Make a Block" in the My Blocks category.', 'Give it a clear name such as "reset game" or "jump".', 'Editing the definition updates every place it is used.'],
        block: 'define draw square',
        tip: 'Custom blocks keep big projects tidy and make bugs easier to fix.'
      },
      {
        title: 'Inputs and Parameters',
        body: 'Add number or text inputs to a custom block so the same block can behave differently each time you call it.',
        bullets: ['Make "draw square (size)" and pass 50 or 100.', 'Inside the definition, the input appears as an orange oval.', 'Boolean inputs create hexagonal slots.'],
        tip: 'Parameters let one block handle many cases instead of copying code.'
      },
      {
        title: 'Run Without Screen Refresh',
        body: 'Tick "Run without screen refresh" when creating a block to make it execute instantly in a single frame. This is essential for fast pen drawings and collision grids.',
        bullets: ['Great for drawing shapes and generating levels.', 'Without it, each block waits a frame so drawing looks slow.', 'Avoid infinite loops in these blocks or the project will freeze.'],
        tip: 'Always make sure a no-refresh block has a finite repeat count.'
      },
      {
        title: 'Clones in Action',
        body: 'Clones are runtime copies of a sprite. Use "create clone of [myself]" to spawn many enemies, bullets, or falling objects without adding dozens of sprites by hand.',
        bullets: ['Put "when I start as a clone" in the same sprite.', 'Set the clone position and variables at the start.', 'Delete clones when they hit the ground or leave the stage.'],
        block: 'create clone of [myself]',
        tip: 'Hide the original sprite and show each clone inside "when I start as a clone".'
      },
      {
        title: 'Variables and Clones',
        body: 'Each clone gets its own copy of "For this sprite only" variables, so every enemy can have its own speed or health, while "For all sprites" variables are shared by everyone.',
        bullets: ['Sprite-only variable: one value per clone.', 'Global variable: one shared value for the whole project.', 'This makes clone-based games surprisingly powerful.'],
        tip: 'Set sprite-only variables inside "when I start as a clone" so each clone begins correctly.'
      }
    ],
    questions: [
      Q('What color are My Blocks?', ['Purple', 'Teal', 'Yellow', 'Pink'], 0, 'My Blocks are purple.'),
      Q('How do you create a custom block?', ['Click "Make a Block" in My Blocks', 'Use "make a variable"', 'Duplicate the stage', 'Press the green flag'], 0, 'The My Blocks palette has the "Make a Block" button.'),
      Q('Why use custom blocks?', ['To make the stage bigger', 'To reuse a group of blocks and keep scripts organized', 'To delete sprites', 'To add sound effects only'], 1, 'Custom blocks are reusable mini-programs (functions/procedures).'),
      Q('What is an input on a custom block?', ['A value passed into the block when it is called', 'A sound file', 'A backdrop', 'A keyboard key'], 0, 'Inputs (arguments) let one custom block work with different values each time.'),
      Q('What does "run without screen refresh" do?', ['Makes the block play a sound', 'Runs the whole block instantly in one frame', 'Deletes the sprite', 'Waits 10 seconds'], 1, 'It skips frame updates while the block runs, useful for instant drawing.'),
      Q('Where do your custom blocks appear after creating them?', ['In the Events palette', 'In the My Blocks palette', 'Only in the backpack', 'On the stage'], 1, 'Your defined blocks show up in My Blocks and can be dragged into scripts.'),
      Q('Which block creates a runtime copy of a sprite?', ['next costume', 'create clone of [myself]', 'stamp', 'broadcast [clone]'], 1, 'Create clone spawns a new live copy of the sprite.'),
      Q('Which hat block runs for each new clone?', ['when green flag clicked', 'when I start as a clone', 'when stage clicked', 'when I receive [start]'], 1, 'Every clone runs its own "when I start as a clone" script.'),
      Q('Which block destroys the clone currently running the script?', ['delete this clone', 'hide', 'stop all', 'erase all'], 0, 'Delete this clone removes that specific clone from the project.'),
      Q('If a variable is "For this sprite only", what do clones get?', ['They share one value with the original', 'Each clone gets its own separate copy', 'No variables at all', 'Only the stage can read it'], 1, 'Local variables are copied per sprite and per clone.'),
      Q('Are "For all sprites" variables shared between clones?', ['Yes, one shared value', 'No, every clone has its own', 'Clones cannot use variables', 'Only when hidden'], 0, 'Global variables are shared by the original, all clones, and all other sprites.'),
      Q('Why are clones ideal for a rain of falling apples?', ['They draw faster than pen blocks', 'You can spawn many independent copies from one sprite', 'They change the backdrop', 'They automatically play sounds'], 1, 'One apple sprite can clone itself repeatedly, and each clone falls independently.'),
      Q('How can "draw square (size)" be more useful than "draw square"?', ['It can draw squares of different sizes by passing a number', 'It uses less memory', 'It deletes old drawings', 'It only works once'], 0, 'An input lets the caller choose the size each time the block runs.'),
      Q('In "when I start as a clone", how do you make an apple keep falling?', ['forever → change y by -5', 'once → move 10 steps', 'set size to 100 %', 'broadcast [fall]'], 0, 'A forever loop with a negative y change moves the clone down continuously.'),
      Q('Why should you delete clones after they leave the stage?', ['To free resources and avoid invisible clones piling up', 'To change the pen color', 'To reset the timer', 'To save the backdrop'], 0, 'Cleaning up clones keeps the project fast and prevents stray scripts from running.')
    ]
  }
];

const PROJECTS = [
  {
    id: 'moving-car',
    num: 1,
    title: 'A Moving Car',
    desc: 'Drive a car around the stage with the arrow keys, beeping the horn as you go.',
    level: 'Beginner',
    time: '20–30 min',
    steps: [
      'Choose a Car sprite and place it near the middle of the stage.',
      'Add "when green flag clicked → forever" and use "key [right arrow] pressed?" with "change x by 5" (and left with -5).',
      'Use "key [up arrow] pressed?" to change y by 5 and down arrow to change y by -5.',
      'Add "when [space] key pressed → play sound [car horn] until done".',
      'Add "if on edge, bounce" or clamp x/y so the car stays on the road.'
    ],
    levelUp: 'Add a road backdrop, make the car turn to face the direction it moves, and show a speed variable that changes when you press the arrows.'
  },
  {
    id: 'catching-game',
    num: 2,
    title: 'A Catching Game',
    desc: 'Move a bowl with your mouse and catch falling apples before they hit the ground.',
    level: 'Beginner',
    time: '30–40 min',
    steps: [
      'Add a Bowl sprite and an Apple sprite; put the bowl at the bottom (y: -140).',
      'In the Bowl: "when green flag clicked → forever → go to mouse-pointer" (set x only if you want it to stay on the ground).',
      'In the Apple: "when green flag clicked → forever → go to x: (pick random -200 to 200) y: 180".',
      'Inside the loop: "repeat until <y position < -170>" with "change y by -5" and "if <touching [Bowl]> then change [score] by 1" plus a reset.',
      'Create a score variable shown on the stage and set it to 0 when the green flag is clicked.'
    ],
    levelUp: 'Add a timer countdown, a lives variable (lose a life when an apple hits the ground), and a "Game Over" broadcast.'
  },
  {
    id: 'soccer',
    num: 3,
    title: 'Soccer Project',
    desc: 'Kick a soccer ball into the goal. Score a goal every time the ball crosses the line!',
    level: 'Intermediate',
    time: '40–50 min',
    steps: [
      'Draw or pick a soccer field backdrop with a goal on the right side.',
      'Place a Ball sprite and use "when green flag clicked → forever → change y by (gravity)" plus "change x by (speed)".',
      'Detect player kicks with "when [space] key pressed → if <touching [player]> then set speed to 8".',
      'Bounce off the ground by checking "if <y position < -140> then set y to -140 and set vertical speed to 6".',
      'When "x position > 210", add 1 to score, play a cheer sound, and reset the ball to the center.'
    ],
    levelUp: 'Add a second player, a goalkeeper that moves up and down, and a best-score variable saved across rounds.'
  },
  {
    id: 'flappy-bird',
    num: 4,
    title: 'Flappy Bird',
    desc: 'Tap space to flap. Fly through the gaps in the pipes without crashing!',
    level: 'Intermediate',
    time: '45–60 min',
    steps: [
      'Create a Bird sprite and a Pipe sprite with two costumes (top and bottom pipe) or a Pipe pair.',
      'In the Bird: "when green flag clicked → forever → change y by (velocity); change velocity by -0.5" for gravity.',
      'Add "when [space] key pressed → set velocity to 7 → play sound [flap]".',
      'Create clones of pipes that spawn at x: 240 and move left with "change x by -3", deleting themselves at x < -250.',
      'Check "if <touching [Pipe]> or <y position > 180> or <y position < -180> then broadcast [game over]".'
    ],
    levelUp: 'Add a "score when bird passes pipe" check, gradually increase scroll speed, and design a start screen with a medal system.'
  },
  {
    id: 'rocket-blaster',
    num: 5,
    title: 'Rocket Blaster',
    desc: 'Pilot a rocket through space and blast asteroids before they hit you.',
    level: 'Intermediate',
    time: '45–60 min',
    steps: [
      'Add a starry space backdrop, a Rocket sprite, and an Asteroid sprite.',
      'Move the rocket with the arrow keys inside a forever loop and keep it inside the stage.',
      'Add a Laser/Bullet sprite: "when [space] key pressed → create clone of [myself]".',
      'In "when I start as a clone": "show → go to [Rocket] → point in direction 0 → repeat until <touching [edge]> → move 10 steps → delete this clone".',
      'Asteroids clone themselves from the top, fall down, and disappear when hit by a bullet or when they touch the rocket.'
    ],
    levelUp: 'Add health/shield hearts, different asteroid sizes with different speeds, and a high-score leaderboard using a list.'
  },
  {
    id: 'ping-pong',
    num: 6,
    title: 'Ping Pong Game',
    desc: 'Bounce the ball off your paddle. Don\'t let it fall past you!',
    level: 'Beginner',
    time: '30–45 min',
    steps: [
      'Draw a Paddle at the bottom and a Ball at the center; add a score variable.',
      'In the Paddle: "forever → set x to mouse x" so you can slide left and right.',
      'In the Ball: "forever → change x by (dx) → change y by (dy)".',
      'Bounce off the walls and top with "if on edge, bounce" or x/y position checks.',
      'If the ball touches the paddle, reverse dy and play a blip; if y < -170, reset the ball and subtract a life.'
    ],
    levelUp: 'Make the ball speed up after every bounce, add a second paddle controlled by the W/S keys, and show a "Best Rally" counter.'
  },
  {
    id: 'jumping-bird',
    num: 7,
    title: 'A Jumping Bird',
    desc: 'A happy bird hops along the ground, jumping over rocks in its way.',
    level: 'Beginner',
    time: '25–35 min',
    steps: [
      'Create a Bird with two costumes (wings up / wings down) and a Rock sprite.',
      'In the Bird: "forever → change y by (gravity); change gravity by -0.4; next costume; wait 0.1 seconds".',
      'Add "when [space] key pressed → if <y position < -120> then set gravity to 8" so it can only jump on the ground.',
      'Keep the bird on the ground with "if <y position < -120> then set y to -120; set gravity to 0".',
      'Clone rocks that move left and broadcast "game over" if the bird touches one.'
    ],
    levelUp: 'Add clouds that drift by, a distance-traveled score, and a "double jump" power-up.'
  },
  {
    id: 'geometry-dash',
    num: 8,
    title: 'Geometry Dash',
    desc: 'A cube races along, jumping over spikes to the beat. One crash and you restart!',
    level: 'Advanced',
    time: '60–75 min',
    steps: [
      'Draw a cube sprite and a spike obstacle; design a "level" list that stores obstacle x positions and types.',
      'Move the whole level left smoothly with a forever loop and a speed variable.',
      'Make the cube jump with "when [space] key pressed → repeat 12 { change y by 8; wait 0.02 } → repeat 12 { change y by -8; wait 0.02 }".',
      'Detect a crash with "if <touching [Spike]> then broadcast [restart]" and reset position, speed, and level items.',
      'Add a progress bar variable based on how far the level has scrolled and a beat-synced soundtrack.'
    ],
    levelUp: 'Build a level editor that saves obstacle positions into a list, add gravity-flip portals, and include three selectable difficulty levels.'
  },
  {
    id: 'virtual-pet',
    num: 9,
    title: 'A Virtual Pet Project',
    desc: 'Adopt a pet! Feed it, play with it and put it to sleep to keep it happy.',
    level: 'Beginner',
    time: '30–40 min',
    steps: [
      'Create three variables: hunger, happiness, and energy (each 0–100).',
      'Add three button sprites: Feed, Play, and Sleep, each with "when this sprite clicked".',
      'Feed changes hunger by +20 and plays a munch sound; Play changes happiness by +20; Sleep changes energy by +25.',
      'Add a "forever → wait 5 seconds → change hunger by -1 → change happiness by -1" loop that slowly drains stats.',
      'Switch costumes or show speech bubbles based on the values (e.g., if hunger < 30 say "I am hungry!").'
    ],
    levelUp: 'Add a pet name typed with "ask and wait", a day/night backdrop cycle, and a list that logs the pet\'s activities.'
  },
  {
    id: 'maze-game',
    num: 10,
    title: 'A Maze Game',
    desc: 'Guide your hero through a tricky maze to reach the treasure — walls block your way!',
    level: 'Intermediate',
    time: '40–55 min',
    steps: [
      'Draw a maze backdrop with corridors and a dark wall color; add a Hero and a Treasure sprite.',
      'Move the hero with the arrow keys using "if <key [right arrow] pressed?> then change x by 5" inside forever.',
      'Prevent walking through walls: before moving, check "if not <touching color [wall]> then change x by 5" (or undo the move if touching).',
      'When "touching [Treasure]?", play a victory sound, show "You found the treasure!", and stop the game.',
      'Add a timer variable and set the hero to the maze start when the green flag is clicked.'
    ],
    levelUp: 'Create multiple maze backdrops as levels, add a "when I receive [next level]" broadcast, and store completion times in a list.'
  }
];

const CATEGORIES = [
  { id: 'Motion', color: '#4c97ff', badge: 'motion' },
  { id: 'Looks', color: '#9966ff', badge: 'looks' },
  { id: 'Sound', color: '#cf63cf', badge: 'looks' },
  { id: 'Events', color: '#ffbf00', badge: 'event' },
  { id: 'Control', color: '#ff8c1a', badge: 'control' },
  { id: 'Sensing', color: '#5cb1d6', badge: 'sensing' },
  { id: 'Operators', color: '#3dc95c', badge: 'operator' },
  { id: 'Variables', color: '#ff8c1a', badge: 'variable' },
  { id: 'Pen', color: '#1fbd9f', badge: 'pen' },
  { id: 'My Blocks', color: '#9966ff', badge: 'custom' }
];
