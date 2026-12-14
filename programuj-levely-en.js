/* Programko s Botom – anglické texty levelov a miestností (prepínač EN).
   Kľúč = id levelu alebo miestnosti z programuj-levely.js. Krátke vety v jednoduchej angličtine pre 6 – 8 rokov.
   Nová miestnosť: pridaj sem riadok s rovnakým id (nazov, uloha, tip ak ho má slovenská verzia).
   `node kontrola-levelov.js` skontroluje, že žiadna miestnosť nechýba. */
window.BV_EN = {
levely: {
  luka:   {nazov:"Meadow",   popis:"first steps"},
  les:    {nazov:"Forest",   popis:"repeat"},
  bana:   {nazov:"Mine",     popis:"backward and puzzles"},
  sneh:   {nazov:"Snow",     popis:"big challenges"},
  sad:    {nazov:"Orchard",  popis:"piles of apples and toadstools"},
  hory:   {nazov:"Mountains", popis:"new block: jump"},
  ostrov: {nazov:"Island",   popis:"north, south, east, west"}
},
miestnosti: {
  "luka-1": {nazov:"First steps", uloha:"Bot, go to the diamond and collect it!", tip:"Count the squares to the diamond. Use move forward that many times. Then use collect."},
  "luka-2": {nazov:"Around the corner", uloha:"The diamond is around the corner. Bot must turn.", tip:"Turn right turns Bot on the spot. Then move forward again."},
  "luka-3": {nazov:"Two diamonds", uloha:"Collect both diamonds."},
  "luka-4": {nazov:"Around the pond", uloha:"Watch out for the water! Go around the pond. Mud is OK.", tip:"First one step. Then turn left and go up. Then go right."},
  "luka-5": {nazov:"Go back!", uloha:"The diamond is behind Bot. Try move backward.", tip:"In the move block, tap forward and choose backward."},
  "luka-6": {nazov:"Twisty path", uloha:"Challenge! Follow the twisty path and collect two diamonds."},
  "les-1": {nazov:"Long path", uloha:"The path is long, and you have only a few blocks. Try repeat. It repeats the blocks inside it.", tip:"Use repeat. Put move forward inside. Then choose how many times."},
  "les-2": {nazov:"Diamond after diamond", uloha:"There is a diamond on every square. Step and collect, step and collect…", tip:"You can put two blocks inside one repeat."},
  "les-3": {nazov:"Forest corner", uloha:"Walk through the forest to the diamond. Repeat saves blocks."},
  "les-4": {nazov:"Stairs", uloha:"The diamonds are on the stairs. One stair: step, turn, step, turn, collect.", tip:"First build one stair. Then put it all inside repeat."},
  "les-5": {nazov:"Fix the program", uloha:"Ben made a program, but Bot bumps into a tree. Find the mistake and fix it.", tip:"Run the program step by step. Where does Bot turn the wrong way?"},
  "les-6": {nazov:"Around the lake", uloha:"Challenge! Go around the whole lake and collect four diamonds.", tip:"Every side of the lake is the same. Build one side and put it inside repeat 4."},
  "bana-1": {nazov:"Where will Bot go?", uloha:"Read the program. Tap the square where Bot stops."},
  "bana-2": {nazov:"There and back", uloha:"One diamond is in front of Bot. One diamond is behind Bot."},
  "bana-3": {nazov:"Finish the program", uloha:"The start of the program is ready. Finish it so Bot collects the diamond."},
  "bana-4": {nazov:"Diamond line", uloha:"The diamonds are in a line and around the corner. Collect all six."},
  "bana-5": {nazov:"Where will Bot go with repeat?", uloha:"There is a repeat here too. Tap the square where Bot stops."},
  "bana-6": {nazov:"Narrow tunnel", uloha:"Challenge! The tunnel goes down like stairs. You can use seven blocks.", tip:"One stair down: step, collect, turn, step, turn back."},
  "sneh-1": {nazov:"Snowy path", uloha:"Collect three diamonds between the snowmen."},
  "sneh-2": {nazov:"Repeat in repeat", uloha:"Bonus! Every side has two diamonds. You can do it with six blocks.", tip:"You can put a repeat inside another repeat."},
  "sneh-3": {nazov:"Fix the program", uloha:"Bot turns too early and bumps. Change one number.", tip:"Count the diamonds in the top row."},
  "sneh-4": {nazov:"Where will Bot go?", uloha:"Careful, Bot goes backward at the end. Tap where Bot stops."},
  "sneh-5": {nazov:"Around the snowmen", uloha:"Go around the snowmen and collect both diamonds."},
  "sneh-6": {nazov:"Big trip", uloha:"Last challenge! The diamonds are in little caves. You need repeat.", tip:"One cave: two steps, turn, step in, collect, step back out, turn back."},
  "sad-1": {nazov:"Pile of apples", uloha:"There are four apples in the pile. Collect takes only one.", tip:"The number on the pile says how many times you need collect. Try repeat 4 with collect inside."},
  "sad-2": {nazov:"Two piles", uloha:"Collect the apples from both piles. Bot can't go through the fence."},
  "sad-3": {nazov:"Watch out, toadstool!", uloha:"Collect the apples, but not the toadstools! Bot can walk over a toadstool.", tip:"Don't use collect on a toadstool. Step, collect, step without collect, and again."},
  "sad-4": {nazov:"Two by two", uloha:"There are two apples on every square. You can do it with four blocks.", tip:"You can put a repeat inside another repeat."},
  "sad-5": {nazov:"Fix the program", uloha:"Bot came to the pile, but left one apple there. Fix the program.", tip:"Look at the number on the pile."},
  "sad-6": {nazov:"Big harvest", uloha:"Challenge! Go around the fence, collect all the apples and stay away from toadstools.", tip:"The top path and the bottom path are the same. Build one path with the turn and put it inside repeat 2."},
  "hory-1": {nazov:"Hop over the stream", uloha:"New block: jump! Bot jumps two squares and goes over the stream.", tip:"Move Bot right in front of the stream. Then use jump."},
  "hory-2": {nazov:"Stones on the path", uloha:"Bot can jump over small stones. You can use six blocks."},
  "hory-3": {nazov:"Jump and collect", uloha:"There are two crystals after every stream."},
  "hory-4": {nazov:"Not over the rock", uloha:"Bot can't jump over a tall rock. Bot can jump over a fence. Find the way.", tip:"First go up to the fence. Then jump over the fence."},
  "hory-5": {nazov:"Finish the program", uloha:"Bot jumped over the first stream. Finish the program so Bot collects the crystal."},
  "hory-6": {nazov:"Mountain lake", uloha:"Challenge! Every side has a stream and a pile of crystals. Seven blocks are enough.", tip:"Every side is the same: step, jump, collect two times, step, turn."},
  "ostrov-1": {nazov:"Compass", uloha:"New block: move north goes north, up on the map. It doesn't matter where Bot is looking.", tip:"N is north, up. S is south, down. E is east, right. W is west, left."},
  "ostrov-2": {nazov:"East and south", uloha:"Go east and then south to the pile of coins."},
  "ostrov-3": {nazov:"Four sides", uloha:"There are coins north, south, east and west of Bot. Collect all four."},
  "ostrov-4": {nazov:"Where will Bot go?", uloha:"Look at the compass and tap where Bot stops."},
  "ostrov-5": {nazov:"Fix the program", uloha:"Bot goes the wrong way and bumps into a palm tree. Change one direction."},
  "ostrov-6": {nazov:"Pirate treasure", uloha:"Challenge! Go down the coin stairs to the big treasure.", tip:"One stair: east, south, collect. At the end there is a pile of five coins."}
}
};
