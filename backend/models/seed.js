const db = require('../db');

function seed() {
  const count = db.prepare('SELECT COUNT(*) as count FROM activities').get().count;
  if (count > 0) return;

  const insertActivity = db.prepare(
    'INSERT INTO activities (name, category, durationSeconds, difficulty, description, coverEmoji) VALUES (?, ?, ?, ?, ?, ?)'
  );
  const insertStep = db.prepare(
    'INSERT INTO workout_steps (activityId, stepOrder, instruction, durationSeconds, jakMessage) VALUES (?, ?, ?, ?, ?)'
  );
  const insertProgress = db.prepare(
    'INSERT INTO progress (activityId, completedAt, pointsEarned) VALUES (?, ?, ?)'
  );
  const insertAchievement = db.prepare(
    'INSERT INTO achievements (name, description, iconEmoji, condition, unlockedAt) VALUES (?, ?, ?, ?, ?)'
  );

  const seedAll = db.transaction(() => {
    // Activities
    const a1 = insertActivity.run('Boogie Blast', 'Dance', 300, 'Easy', 'A fun dance routine that gets your feet moving with simple, energetic moves everyone can do!', '🕺');
    const a2 = insertActivity.run('Hip Hop Groove', 'Dance', 480, 'Medium', 'Learn cool hip hop moves and become the star of the dance floor!', '🎵');
    const a3 = insertActivity.run('Dance Party Warm-Up', 'Dance', 240, 'Easy', 'The perfect 4-minute warm-up to get your body ready for any workout!', '🎉');
    const a4 = insertActivity.run('Morning Stretch', 'Yoga', 360, 'Easy', 'Wake up your body with gentle stretches that feel amazing in the morning!', '🌅');
    const a5 = insertActivity.run('Warrior Pose Flow', 'Yoga', 420, 'Medium', 'Master powerful warrior poses that build balance and inner strength!', '🧘');
    const a6 = insertActivity.run('Animal Yoga Adventure', 'Yoga', 300, 'Easy', 'Act like your favorite animals while doing yoga — be a frog, snake, and cat!', '🐸');
    const a7 = insertActivity.run('Super Hero Training', 'Strength', 540, 'Medium', 'Train like a superhero! Build strength and power with exciting exercises!', '🦸');
    const a8 = insertActivity.run('Jump & Squat Blast', 'Strength', 480, 'Hard', 'An intense lower body workout with jumps and squats for the fearless!', '💪');
    const a9 = insertActivity.run('Push-Up Power Challenge', 'Strength', 420, 'Hard', 'Challenge yourself with different push-up variations to build upper body strength!', '🏋️');
    const a10 = insertActivity.run('Balance & Core Quest', 'Strength', 360, 'Medium', 'Strengthen your core and improve balance with fun challenges!', '⚡');

    // Steps for Boogie Blast
    insertStep.run(a1.lastInsertRowid, 1, 'Warm-Up March', 30, 'March in place! Get those legs moving!');
    insertStep.run(a1.lastInsertRowid, 2, 'Side Shuffle Left & Right', 45, 'Shuffle left, shuffle right — you\'re doing amazing!');
    insertStep.run(a1.lastInsertRowid, 3, 'Jump & Clap', 30, 'Jump up and clap your hands on every jump!');
    insertStep.run(a1.lastInsertRowid, 4, 'Hip Wiggle Freestyle', 45, 'Wiggle those hips to the beat — be silly, have fun!');
    insertStep.run(a1.lastInsertRowid, 5, 'Cool Down Sway', 30, 'Great job! Sway gently side to side to cool down!');

    // Steps for Hip Hop Groove
    insertStep.run(a2.lastInsertRowid, 1, 'Freeze Pose', 20, 'Strike a cool pose and FREEZE!');
    insertStep.run(a2.lastInsertRowid, 2, 'Running Man', 50, 'Alternate your arms and march those knees up HIGH!');
    insertStep.run(a2.lastInsertRowid, 3, 'Robot Dance', 45, 'Be a robot! Move stiffly and mechanically!');
    insertStep.run(a2.lastInsertRowid, 4, 'Spin & Pop', 40, 'Spin around then pop your arms out — so cool!');
    insertStep.run(a2.lastInsertRowid, 5, 'Final Hip Hop Sequence', 45, 'You\'ve got the moves! Show everything you learned!');

    // Steps for Dance Party Warm-Up
    insertStep.run(a3.lastInsertRowid, 1, 'Head Nod to the Beat', 20, 'Nod that head! Feel the music!');
    insertStep.run(a3.lastInsertRowid, 2, 'Shoulder Rolls', 25, 'Roll those shoulders forward... now backward!');
    insertStep.run(a3.lastInsertRowid, 3, 'Hip Circles', 30, 'Make BIG circles with your hips! Round and round!');
    insertStep.run(a3.lastInsertRowid, 4, 'Hand Waves', 25, 'Wave those hands like a superstar on stage!');
    insertStep.run(a3.lastInsertRowid, 5, 'Full Body Groove', 40, 'Mix it all together! You\'re on fire!');

    // Steps for Morning Stretch
    insertStep.run(a4.lastInsertRowid, 1, 'Deep Belly Breathing', 30, 'Breathe in the fresh morning air... and out slowly!');
    insertStep.run(a4.lastInsertRowid, 2, 'Reach for the Sun', 60, 'Reach up as high as you can! Touch that sunshine!');
    insertStep.run(a4.lastInsertRowid, 3, 'Child\'s Pose Rest', 45, 'Rest like a sleepy puppy. Relax everything!');
    insertStep.run(a4.lastInsertRowid, 4, 'Cat-Cow Stretch', 45, 'Arch your back like a scary cat, then dip it like a happy cow!');
    insertStep.run(a4.lastInsertRowid, 5, 'Seated Forward Fold', 30, 'Reach for your toes! You\'re a yoga superstar!');

    // Steps for Warrior Pose Flow
    insertStep.run(a5.lastInsertRowid, 1, 'Mountain Pose Stand', 30, 'Stand tall and proud like an unshakeable mountain!');
    insertStep.run(a5.lastInsertRowid, 2, 'Warrior I', 45, 'Lunge forward and reach both arms up to the sky!');
    insertStep.run(a5.lastInsertRowid, 3, 'Warrior II', 45, 'Open your arms wide like eagle wings! Hold strong!');
    insertStep.run(a5.lastInsertRowid, 4, 'Tree Balance Pose', 30, 'Balance on one leg! Wobbling just means your muscles work!');
    insertStep.run(a5.lastInsertRowid, 5, 'Downward Dog', 30, 'Make an upside-down V! Walk your feet in place!');

    // Steps for Animal Yoga Adventure
    insertStep.run(a6.lastInsertRowid, 1, 'Cobra Pose Hiss', 30, 'Slither like a cobra and HISS!');
    insertStep.run(a6.lastInsertRowid, 2, 'Happy Baby Rock', 40, 'Lie on your back and grab your feet — rock like a baby!');
    insertStep.run(a6.lastInsertRowid, 3, 'Butterfly Wing Flaps', 45, 'Press your feet together and flutter those butterfly wings!');
    insertStep.run(a6.lastInsertRowid, 4, 'Frog Jump Squats', 30, 'Ribbit! Squat low and jump forward like a frog!');
    insertStep.run(a6.lastInsertRowid, 5, 'Resting Cat Curl', 30, 'Curl up like a sleepy cat after a long day of adventures!');

    // Steps for Super Hero Training
    insertStep.run(a7.lastInsertRowid, 1, 'Jumping Jack Warm-Up', 45, 'Every superhero warms up! Jump those jacks fast!');
    insertStep.run(a7.lastInsertRowid, 2, 'Power Push-Ups', 50, 'Every push-up makes you stronger! You\'ve got this!');
    insertStep.run(a7.lastInsertRowid, 3, 'Super Squat Jumps', 45, 'Squat down low then LAUNCH yourself up like a rocket!');
    insertStep.run(a7.lastInsertRowid, 4, 'Plank Hero Hold', 30, 'HOLD that plank! Superheroes have super core strength!');
    insertStep.run(a7.lastInsertRowid, 5, 'Victory Superhero Pose', 20, 'SUPERHERO MODE ACTIVATED! Strike your best hero pose!');

    // Steps for Jump & Squat Blast
    insertStep.run(a8.lastInsertRowid, 1, 'High Knees Sprint', 45, 'Pump those knees up as fast as you can!');
    insertStep.run(a8.lastInsertRowid, 2, 'Jump Squats', 50, 'Squat deep then BLAST OFF into the air!');
    insertStep.run(a8.lastInsertRowid, 3, 'Burpee Power Moves', 45, 'The legendary burpee! Down, plank, jump up, REPEAT!');
    insertStep.run(a8.lastInsertRowid, 4, 'Mountain Climber Rush', 45, 'FAST mountain climbers! Climb that invisible peak!');
    insertStep.run(a8.lastInsertRowid, 5, 'Final Burst Sprint', 30, 'GIVE IT EVERYTHING! Last 30 seconds — GO GO GO!');

    // Steps for Push-Up Power Challenge
    insertStep.run(a9.lastInsertRowid, 1, 'Arm Circle Warm-Up', 30, 'Big arm circles to wake up those muscles!');
    insertStep.run(a9.lastInsertRowid, 2, 'Standard Push-Ups', 60, 'Down... and UP! Feel that strength building with every rep!');
    insertStep.run(a9.lastInsertRowid, 3, 'Wide Push-Ups', 50, 'Arms extra wide now! Work those chest muscles!');
    insertStep.run(a9.lastInsertRowid, 4, 'Diamond Push-Ups', 40, 'Make a diamond shape with your hands. Elite level move!');
    insertStep.run(a9.lastInsertRowid, 5, 'Tricep Dips (use chair)', 40, 'Use a sturdy chair! Lower down slow, push up STRONG!');

    // Steps for Balance & Core Quest
    insertStep.run(a10.lastInsertRowid, 1, 'Single Leg Balance', 45, 'Wobble? That just means your muscles are working hard!');
    insertStep.run(a10.lastInsertRowid, 2, 'Bicycle Crunch Pedal', 40, 'Pedal those legs in the air! Touch elbow to opposite knee!');
    insertStep.run(a10.lastInsertRowid, 3, 'Straight Leg Raises', 40, 'Lift those legs S-L-O-W-L-Y! Feel that belly burn!');
    insertStep.run(a10.lastInsertRowid, 4, 'Side Plank Hold', 30, 'Stack those feet and hold sideways — you\'re incredible!');
    insertStep.run(a10.lastInsertRowid, 5, 'Superman Flying Hold', 30, 'Lift arms AND legs off the ground — FLY like Superman!');

    // Progress records (4-day streak)
    insertProgress.run(a1.lastInsertRowid, '2026-05-08T09:15:00.000Z', 50);
    insertProgress.run(a4.lastInsertRowid, '2026-05-08T16:30:00.000Z', 50);
    insertProgress.run(a7.lastInsertRowid, '2026-05-09T10:00:00.000Z', 100);
    insertProgress.run(a2.lastInsertRowid, '2026-05-10T11:20:00.000Z', 100);
    insertProgress.run(a6.lastInsertRowid, '2026-05-10T17:00:00.000Z', 50);
    insertProgress.run(a3.lastInsertRowid, '2026-05-11T08:45:00.000Z', 50);

    // Achievements
    insertAchievement.run('First Steps', 'Complete your very first workout!', '🌟', 'first_workout', '2026-05-08T09:15:00.000Z');
    insertAchievement.run('On Fire!', 'Work out 3 days in a row', '🔥', 'streak_3', '2026-05-10T11:20:00.000Z');
    insertAchievement.run('Five Timer', 'Complete 5 workouts total', '⭐', 'workouts_5', '2026-05-10T17:00:00.000Z');
    insertAchievement.run('Dance Floor Star', 'Complete 3 dance workouts', '💃', 'dance_3', '2026-05-11T08:45:00.000Z');
    insertAchievement.run('Point Collector', 'Earn 300 total points', '🎯', 'points_300', '2026-05-10T17:00:00.000Z');
    insertAchievement.run('Strength Hero', 'Complete 3 strength workouts', '💪', 'strength_3', null);
    insertAchievement.run('Zen Master', 'Complete 3 yoga workouts', '🧘', 'yoga_3', null);
    insertAchievement.run('Week Champion', 'Work out 7 days in a row', '🏆', 'streak_7', null);
  });

  seedAll();
  console.log('Database seeded successfully');
}

seed();
