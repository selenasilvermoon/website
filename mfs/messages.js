/*
  MEMOS FROM SOURCE: the memo list.

  HOW THIS WORKS
  - The page starts on the "start" date below and shows one memo per day.
  - Each day of the week has its own theme. Sunday is first, Saturday is last.
    Do not change the order of the seven themes. The page counts on it.
  - Each theme has a list of memos. Week 1 uses the first memo in each list,
    week 2 uses the second, and so on. When a list runs out, it starts over
    from the top, so a day never goes blank.
  - Each memo has five parts:
      t     the main message
      l     the label for the extra layer (P.S.  /  Circling back:  /  Per my last message:  /  Decoded:)
      p     the extra layer: what it means, an example, and something to try
      love  the handwritten sign-off ("Love, ...")
      sent  the small "Sent from ..." line
  - To add memos, copy one whole memo (from the { to the }) onto the end of the
    right list, put a comma after the one before it, and change the words.
    Then replace this file on GitHub.
  - Keep sign-offs and "Sent from" lines free of dates, because memos repeat.
*/
window.MFS = {
  start: "2026-12-06",

  /* THE LITTLE STICKY NOTES AROUND THE BOARD
     Three of these show on the board each day, in different spots, and they
     rotate daily. Add as many as you want. Keep each one short, with straight
     quotes around it and a comma after it. Keep at least 3 in the list. */
  notes: [
    "Did you drink your water today?",
    "Get up and dance after 30 minutes of sitting.",
    "Unclench your jaw.",
    "Drop your shoulders. They're up by your ears.",
    "Go outside and look at something far away.",
    "Text the friend you keep thinking about.",
    "Close one tab. Just one.",
    "Eat something that was once a plant.",
    "Stretch. Yes, right now.",
    "Take one slow breath. Make the exhale longer.",
    "Have you eaten today? Real food counts.",
    "Your phone can wait five minutes.",
    "Open a window.",
    "Wash your face and feel the water.",
    "Put one thing back where it belongs.",
    "Pet something soft.",
    "Go to bed 15 minutes earlier tonight.",
    "Say no to one thing today.",
    "Check your posture. The slouch is showing.",
    "Touch grass. Or a tree. Or a rock.",
    "Play one song all the way through.",
    "Wiggle your toes.",
    "You are allowed to take the long way.",
    "Send yourself something kind.",
    "Eat a snack with some protein.",
    "Light a candle for no reason.",
    "Look up at the sky for ten seconds.",
    "Hum something. It calms the nervous system.",
    "Be nice to the person in the mirror.",
    "Walk around the block, or just the room.",
  ],
  themes: [
    {
      name: "Rest",
      messages: [
        {
          t: "Rest does not need to be earned. Lie down. Source already signed off.",
          l: "P.S.",
          p: "Rest is a basic need, and you do not have to finish your list or hit a breaking point to qualify for it. For example, canceling the one optional thing and lying down without scrolling. Try this: set a timer for ten minutes and do nothing on purpose.",
          love: "Love, your nervous system",
          sent: "Sent from the couch"
        },
        {
          t: "You've done enough healing this week. Go be a mediocre person on the couch and let that be fine.",
          l: "Per my last message:",
          p: "Healing turns into another performance when you track it, grade it, and optimize it. For example, feeling guilty on a Sunday because you skipped journaling. Try this: skip one practice today on purpose and notice that nothing collapses.",
          love: "Love, your tired self",
          sent: "Sent from under a blanket"
        },
        {
          t: "Lying on the floor counts as nervous system work. Stay there a minute.",
          l: "Decoded:",
          p: "Lying flat gives your body a chance to settle, because nothing is asking it to hold you up. For example, the floor after a long day, when even the couch feels like too much effort. Try this: lie down, put a hand on your belly, and take five slow breaths before you get up.",
          love: "Love, your spine",
          sent: "Sent from the floor"
        },
        {
          t: "Take a day off from improving yourself. The self will still be there Monday.",
          l: "P.S.",
          p: "Constant self-improvement can become a way to avoid being a person who is already fine. For example, listening to a self-help podcast during your only free hour. Try this: spend one hour today on something with no purpose and no lesson.",
          love: "Love, you",
          sent: "Sent from your day off"
        }
      ]
    },
    {
      name: "Do the Practice",
      messages: [
        {
          t: "You know the practice. Today's message is to actually do the practice.",
          l: "Circling back:",
          p: "Knowing what helps and doing it are two separate skills, and only one of them changes your day. For example, you can explain breathwork in detail and still skip your three breaths. Try this: do the smallest version of your practice before you check your phone.",
          love: "Love, your future self",
          sent: "Sent from next week, where you did it"
        },
        {
          t: "Nobody ever healed by understanding it harder.",
          l: "Decoded:",
          p: "Understanding is a start, and the body changes through repetition. For example, reading a fifth article on boundaries and still saying yes to something you want to refuse. Try this: say no to one small thing today and notice how it feels in your body.",
          love: "Love, your body",
          sent: "Sent from below the neck"
        },
        {
          t: "Five minutes of the boring practice beats an hour of planning the perfect one.",
          l: "P.S.",
          p: "A short practice you actually do will teach you more than an elaborate one you keep postponing. For example, a perfect morning routine that exists only in your notes app. Try this: pick one practice and do it for five minutes, badly, today.",
          love: "Love, Source",
          sent: "Sent from the five minutes you have right now"
        },
        {
          t: "Your altar is dusty and your excuses are freshly polished. Pick one to wipe down.",
          l: "Per my last message:",
          p: "Excuses stay shiny because you use them every day, and a practice gets dusty when you skip it. For example, telling yourself you will start when things calm down. Try this: wipe the actual altar today, then light one candle or say one sentence of intention.",
          love: "Love, your altar",
          sent: "Sent from a very dusty shelf"
        }
      ]
    },
    {
      name: "Shadow",
      messages: [
        {
          t: "Your shadow has been running your life for years without a salary. Time for a meeting.",
          l: "Decoded:",
          p: "The shadow is the set of traits you learned to hide, and hidden traits still steer your choices from behind the scenes. For example, overreacting to someone loud because you were taught never to take up space. Try this: write down one trait you judge harshly in others and ask where it lives in you.",
          love: "Love, the part you keep hiding",
          sent: "Sent from behind the door you keep closing"
        },
        {
          t: "If you say 'protecting my peace' every time someone tells you the truth, check whether it's peace or just a door you keep slamming.",
          l: "Per my last message:",
          p: "Protecting your peace is real, and it can also become a polite way to avoid feedback that stings. For example, blocking someone right after they name a pattern you already suspected. Try this: before you cut off a conversation, ask yourself which part of it was true.",
          love: "Love, your own reflection",
          sent: "Sent from the other side of the door"
        },
        {
          t: "The thing that irritates you most about them is worth a closer look. Bring a flashlight and a snack.",
          l: "P.S.",
          p: "Strong irritation often points to something you have not made peace with in yourself. For example, finding a coworker's confidence unbearable because you were raised to be modest. Try this: list what bothers you about one person, then circle anything you secretly wish you could do.",
          love: "Love, your shadow",
          sent: "Sent from the basement, where the good snacks are"
        },
        {
          t: "Shadow work includes the parts of you that are good. Go find the gold you keep hiding.",
          l: "Decoded:",
          p: "The golden shadow is made of the strengths you disown, usually because owning them once felt unsafe or boastful. For example, brushing off a compliment about your talent because it feels like bragging. Try this: say thank you to the next compliment and stop there.",
          love: "Love, your golden shadow",
          sent: "Sent from the gold you buried"
        }
      ]
    },
    {
      name: "Ego Check",
      messages: [
        {
          t: "Wanting to be the most spiritually evolved person in the room is a very unevolved thing to want.",
          l: "Per my last message:",
          p: "Chasing the title of most evolved is ego in a robe. For example, correcting someone's tarot reading in the group chat so everyone knows you know. Try this: next time you want to show what you know, ask a question instead.",
          love: "Love, everyone else in the room",
          sent: "Sent from the group chat"
        },
        {
          t: "That sign you saw agreed with what you already wanted. Convenient. Ask it something you don't want the answer to.",
          l: "Decoded:",
          p: "Signs are easy to read in your favor, so the real test is a question where you would be disappointed by the answer. For example, seeing a feather and deciding it means the job offer is perfect while ignoring the red flags. Try this: write down your question and what you hope the answer is before you go looking for a sign.",
          love: "Love, your inner skeptic",
          sent: "Sent from the other side of the feather"
        },
        {
          t: "Your boundaries might be a fancier way of avoiding a hard conversation. Check the receipts.",
          l: "Per my last message:",
          p: "A healthy boundary protects you, and an avoidant one keeps you from saying something uncomfortable. For example, announcing you are not available for that energy instead of telling your friend what hurt. Try this: say the hard thing directly once this week and see what happens.",
          love: "Love, the conversation you're avoiding",
          sent: "Sent from your drafts folder"
        },
        {
          t: "Being right and being free are two different things. Pick one for today.",
          l: "P.S.",
          p: "Needing to be right keeps you tied to an argument long after it ends. For example, replaying a debate in the shower and rehearsing your win. Try this: let one thing go unsaid today, even though you could prove your point.",
          love: "Love, Source",
          sent: "Sent from the group chat, where nobody is keeping score"
        }
      ]
    },
    {
      name: "Nervous System",
      messages: [
        {
          t: "You can't think your way out of a body that believes it's in danger. Exhale slowly first. Then we'll talk.",
          l: "Decoded:",
          p: "When your body is in alarm mode, logic gets quieter, so calming the body often comes before solving the problem. For example, trying to reason with your own panic while your heart is pounding. Try this: breathe out longer than you breathe in for one minute, then look at the problem again.",
          love: "Love, your vagus nerve",
          sent: "Sent from your exhale"
        },
        {
          t: "Your intuition might be anxiety in a nice cloak. Regulate, then ask again.",
          l: "Circling back:",
          p: "Intuition and anxiety can feel alike in the moment, which is why checking in after you settle helps. For example, a sudden gut feeling to cancel plans that fades after a walk. Try this: do two minutes of slow breathing, then ask the question again and compare the answers.",
          love: "Love, your intuition (or your anxiety, hard to say)",
          sent: "Sent from somewhere in your chest"
        },
        {
          t: "Drink the water. Unclench the jaw. Drop the shoulders. Source can wait thirty seconds.",
          l: "P.S.",
          p: "Small body cues tell your nervous system whether it is safe to relax. For example, noticing your shoulders are touching your ears during a stressful email. Try this: take a sip of water, let your jaw hang slightly open, and drop your shoulders on an exhale.",
          love: "Love, your jaw",
          sent: "Sent from your shoulders, up by your ears"
        },
        {
          t: "You keep calling it a busy season. Your nervous system calls it a lifestyle and it has questions.",
          l: "Per my last message:",
          p: "When busy never ends, the body treats it as the normal state and stops getting real recovery. For example, saying things will slow down soon for the third year in a row. Try this: put one real pause on your calendar this week and treat it like a meeting you cannot move.",
          love: "Love, your nervous system",
          sent: "Sent from your calendar, which is full"
        }
      ]
    },
    {
      name: "Bypass Alert",
      messages: [
        {
          t: "Spiritual bypassing is still bypassing, even with a crystal on it.",
          l: "Decoded:",
          p: "Spiritual bypassing means using spiritual ideas to skip a feeling instead of feeling it. For example, saying everything is energy when you are really furious at your sister. Try this: name the feeling out loud first, then reach for the practice.",
          love: "Love, your actual feelings",
          sent: "Sent from underneath the affirmation"
        },
        {
          t: "'Everything happens for a reason' has never comforted anyone mid-crisis. Sit with them. Stop talking. Bring snacks.",
          l: "Per my last message:",
          p: "A quick explanation can make the speaker feel better while the other person feels unheard. For example, telling a grieving friend it is all part of the plan. Try this: ask what they need right now, then listen without fixing.",
          love: "Love, anyone who needed a hug",
          sent: "Sent from the group chat"
        },
        {
          t: "Love and light is a lovely thing to say after you've been angry. Saying it first just skips the anger.",
          l: "Decoded:",
          p: "Positive language lands better once the hard feeling has had its turn. For example, posting good vibes only while you are still stewing about an argument. Try this: write the angry version first, then decide whether you still want to send the light one.",
          love: "Love, your anger",
          sent: "Sent from behind the good vibes"
        },
        {
          t: "Gratitude is great. Gratitude used as a gag order on your own feelings is a problem.",
          l: "Per my last message:",
          p: "Gratitude and sadness can sit side by side, and forcing thanks too early can shut the hard feeling out. For example, telling yourself you should not be upset because other people have it worse. Try this: say out loud, I'm grateful for this, and I'm still sad about that.",
          love: "Love, your feelings (all of them)",
          sent: "Sent from the part of you that is allowed to be sad"
        }
      ]
    },
    {
      name: "Integration",
      messages: [
        {
          t: "Insight without change is just entertainment. You've had plenty of entertainment.",
          l: "Circling back:",
          p: "An insight only counts once it shows up in what you do. For example, explaining your attachment style perfectly and still texting the person who ghosted you. Try this: pick one behavior from your last big insight and do the opposite once today.",
          love: "Love, your internal guidance system",
          sent: "Sent from the part that already knows"
        },
        {
          t: "Source is not impressed by your 40 saved reels on shadow work. Go feel the thing.",
          l: "Decoded:",
          p: "Collecting information can feel like progress while the real work waits. For example, saving ten posts about inner child healing and never opening them again. Try this: delete the saved posts you will not act on, and do one thing from the one you keep.",
          love: "Love, your saved folder",
          sent: "Sent from your saved folder"
        },
        {
          t: "Pick one thing you learned this year and actually live it for a week. Just one. Yes, you.",
          l: "P.S.",
          p: "One lesson lived for a week teaches you more than ten lessons you only understand. For example, choosing rest is allowed and actually taking a break each afternoon. Try this: write your one thing on a sticky note and put it where you will see it every day.",
          love: "Love, you",
          sent: "Sent from a sticky note on your mirror"
        },
        {
          t: "Close the course tab. Do the thing the last course told you to do.",
          l: "Per my last message:",
          p: "Another course can become a way to feel productive without changing anything. For example, buying a new program while the workbook from the last one is still blank. Try this: open the last course you bought and finish one exercise today.",
          love: "Love, your unfinished workbook",
          sent: "Sent from page one of the workbook"
        }
      ]
    }
  ]
};
