// Every clip the narrator can say. Audio files live in audio/<id>.mp3,
// recorded with HeyGen Voice (see tools/record_narration.py).
// Requests are built from short pieces, e.g.
//   want + n3 + c_blue + tp_blocks  ->  "This customer wants three blue blocks."
// If a clip is missing, the device's own voice reads the whole sentence instead.
// Keep one entry per line in the form   id: "text",   (the recorder reads this file).
window.TS = window.TS || {};
TS.LINES = {
  // welcome and tips
  welcome: "Welcome to your toy shop! Customers will tell you what they want. Listen carefully, then tap the toys on the shelves to put them in the basket.",
  give_tip: "When the basket is ready, tap the green tick to give it to the customer.",

  // request pieces
  want: "This customer wants...",
  want_something: "This customer wants something...",
  and: "and",

  // numbers
  n1: "one",
  n2: "two",
  n3: "three",
  n4: "four",
  n5: "five",
  n6: "six",
  n7: "seven",
  n8: "eight",
  n9: "nine",
  n10: "ten",

  // colours and sizes
  c_red: "red",
  c_blue: "blue",
  c_yellow: "yellow",
  c_green: "green",
  s_big: "big",
  s_small: "small",

  // toys (one)
  t_ball: "ball.",
  t_teddy: "teddy bear.",
  t_car: "car.",
  t_duck: "duck.",
  t_drum: "drum.",
  t_kite: "kite.",
  t_boat: "boat.",
  t_train: "train.",
  t_bunny: "bunny.",
  t_xylophone: "xylophone.",
  t_robot: "robot.",
  t_blocks: "block.",
  t_rocket: "rocket.",
  t_dinosaur: "dinosaur.",
  t_balloon: "balloon.",

  // toys (more than one)
  tp_ball: "balls.",
  tp_teddy: "teddy bears.",
  tp_car: "cars.",
  tp_duck: "ducks.",
  tp_drum: "drums.",
  tp_kite: "kites.",
  tp_boat: "boats.",
  tp_train: "trains.",
  tp_bunny: "bunnies.",
  tp_xylophone: "xylophones.",
  tp_robot: "robots.",
  tp_blocks: "blocks.",
  tp_rocket: "rockets.",
  tp_dinosaur: "dinosaurs.",
  tp_balloon: "balloons.",

  // clue requests
  clue_fly: "This customer wants a toy that can fly.",
  clue_bath: "This customer wants a toy for the bath.",
  clue_wheels: "This customer wants a toy with wheels.",
  clue_soft: "This customer wants a soft, cuddly toy.",
  clue_music: "This customer wants a toy that makes music.",

  // feedback
  good1: "Great job!",
  good2: "Well done!",
  good3: "Perfect! The customer is very happy.",
  good4: "Brilliant shopkeeping!",
  wrong_more: "Not quite. The customer wants more toys than that.",
  wrong_less: "Oops, that is too many. Tap a toy in the basket to take it out.",
  wrong_kind: "Oops, that is not quite right. Listen again and look at the speech bubble.",
  empty: "The basket is empty. Tap a toy on the shelf first.",
  hint: "Look for the toys that are glowing.",

  // buying toys and decorations
  can_buy: "You have enough coins to buy a new toy! Tap the toy catalogue.",
  cat_open: "This is the toy catalogue. Use your coins to buy new toys for your shop.",
  deco_open: "Let's make the shop look beautiful! Use your coins to buy decorations.",
  not_enough: "You need more coins for that. Help more customers to earn coins.",
  deco_bought: "Ooh, that looks lovely!",
  all_toys: "Wow! You have bought every toy. Your toy shop is amazing!",

  // new toys unlock new kinds of request
  u_kite: "Hooray! You bought a kite. Now customers can ask for a toy that can fly.",
  u_boat: "Hooray! You bought a boat. Now customers can ask for a toy for the bath.",
  u_train: "Hooray! You bought a train. Now customers can ask for a toy with wheels.",
  u_bunny: "Hooray! You bought a bunny. Now customers can ask for a soft, cuddly toy.",
  u_xylophone: "Hooray! You bought a xylophone. Now customers can ask for a toy that makes music.",
  u_robot: "Hooray! You bought a robot. Now customers can ask for two different toys. Listen for the word and.",
  u_blocks: "Hooray! You bought some building blocks. Now customers can ask for blocks in different colours. Count carefully!",
  u_rocket: "Hooray! You bought a rocket. Five, four, three, two, one, blast off! Now customers can ask for up to five toys.",
  u_dinosaur: "Hooray! You bought a dinosaur. Now customers can ask for three different toys. Can you remember them all?",
  u_balloon: "Hooray! You bought some balloons. Now customers can ask for something in a colour, like something red.",
};
