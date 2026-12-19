setcpm(20);

$: arrange(
  [8, note("c3 ~ eb3 ~ g3 ~ bb2 ~").sound("sawtooth").lpf(350).room(0.8).gain(0.22)],
  [8, note("c3 ~ eb3 ~ g3 ~ bb2 ~").sound("sawtooth").lpf(350).room(0.8).gain(0.22)]
);

$: arrange(
  [8, note("c5 ~ ~ eb5 ~ ~ g5 ~").sound("triangle").lpf(1200).room(0.8).gain(0.2)],
  [8, note("c5 ~ ~ eb5 ~ ~ g5 ~").sound("triangle").lpf(1200).room(0.8).gain(0.2)]
);

$: arrange(
  [8, s("~")],
  [8, s("bd ~ ~ ~").bank("RolandTR909").gain(0.6)]
);

$: arrange(
  [8, s("~")],
  [8, s("hh*4").bank("RolandTR909").gain(0.15)]
);

$: arrange(
  [8, s("~")],
  [8, s("bd ~ bd ~").bank("RolandTR909").gain(0.7)],
  [8, s("bd ~ bd bd").bank("RolandTR909").gain(0.9)]
);

$: arrange(
  [8, s("~")],
  [8, s("~ sd ~ sd").bank("RolandTR909").gain(0.45)],
  [8, s("sd*4").bank("RolandTR909").gain(0.5)]
);

$: arrange(
  [8, s("~")],
  [8, s("hh*8").bank("RolandTR909").gain(0.3)],
  [8, s("hh*16").bank("RolandTR909").gain(0.45)]
);

$: arrange(
  [8, note("~")],
  [8, note("c5 eb5 g5 bb5").sound("square").lpf(1800).gain(0.3)],
  [8, note("c5 eb5 g5 bb5 c6 bb5 g5 eb5").sound("square").lpf(2500).gain(0.45)]
);

$: arrange(
  [16, s("bd*4").bank("RolandTR909").gain(1)],
  [8, s("bd*4").bank("RolandTR909").gain(1)]
);

$: arrange(
  [16, s("~ sd ~ sd").bank("RolandTR909").gain(0.95)],
  [8, s("~ sd ~ [sd sd]").bank("RolandTR909").gain(1)]
);

$: arrange(
  [16, note("c2 ~ c2 c2 bb1 ~ g1 ~").sound("sawtooth").lpf(100).gain(0.95)],
  [8, note("c2 c2 ~ c2 bb1 ~ g1 g1").sound("sawtooth").lpf(90).gain(1)]
);

$: arrange(
  [16, note("c1 ~ ~ c1 ~ bb0 ~ g0").sound("square").lpf(65).gain(0.7)],
  [8, note("c1 c1 ~ c1 bb0 ~ g0 g0").sound("square").lpf(70).gain(0.75)]
);

$: arrange(
  [16, note("c5 eb5 g5 bb5 g5 eb5 c5 bb4").sound("square").lpf(2800).gain(0.7)],
  [8, note("c5 eb5 g5 bb5 c6 bb5 g5 eb5").sound("square").lpf(3200).gain(0.75)]
);

$: arrange(
  [16, note("~ g5 ~ eb5 ~ c5 ~ bb4").sound("square").lpf(2400).gain(0.4)],
  [8, note("g5 ~ eb5 ~ c5 ~ bb4 ~").sound("square").lpf(2600).gain(0.45)]
);

$: arrange(
  [16, s("hh*16").bank("RolandTR909").gain(0.4)],
  [8, s("hh*32").bank("RolandTR909").gain(0.3)]
);

$: arrange(
  [16, s("~ oh ~ oh ~ ~ oh ~").bank("RolandTR909").gain(0.35)],
  [8, s("~ oh ~ oh ~ oh ~ oh").bank("RolandTR909").gain(0.4)]
);

$: arrange(
  [16, s("~ cp ~ cp cp ~ cp ~").bank("RolandTR909").gain(0.55)],
  [8, s("cp ~ cp cp ~ cp ~ cp").bank("RolandTR909").gain(0.65)]
);

$: arrange(
  [16, s("rim ~ ~ rim ~ rim ~ ~").gain(0.45)],
  [8, s("rim ~ rim ~ rim rim ~ rim").gain(0.5)]
);

$: arrange(
  [16, note("c3 ~ eb3 ~ g3 ~ bb2 ~").sound("sawtooth").lpf(300).room(0.6).gain(0.15)],
  [8, note("c3 ~ eb3 ~ g3 ~ bb2 ~").sound("sawtooth").lpf(350).room(0.6).gain(0.18)]
);

$: arrange(
  [24, s("~")],
  [8, s("bd ~ ~ ~").bank("RolandTR909").gain(0.5)]
);

$: arrange(
  [24, note("~")],
  [8, note("c4 eb4 g4 bb4 g4 eb4 c4 ~").sound("triangle").lpf(1800).room(0.7).gain(0.35)]
);

$: arrange(
  [24, note("~")],
  [8, note("c2 ~ ~ ~ bb1 ~ ~ ~").sound("sawtooth").lpf(100).gain(0.5)]
);

$: arrange(
  [24, note("c3 ~ ~ ~ eb3 ~ ~ ~").sound("sawtooth").lpf(250).room(1).gain(0.18)],
  [8, note("c3 eb3 g3 bb3").sound("triangle").lpf(600).room(0.8).gain(0.22)]
);

$: arrange(
  [32, s("~")],
  [8, s("bd ~ bd ~").bank("RolandTR909").gain(0.8)]
);

$: arrange(
  [32, s("~")],
  [8, s("sd*8").bank("RolandTR909").gain(0.65)]
);

$: arrange(
  [32, s("~")],
  [8, s("hh*32").bank("RolandTR909").gain(0.4)]
);

$: arrange(
  [32, note("~")],
  [8, note("c5 eb5 g5 bb5 c6 bb5 g5 bb5").sound("square").lpf(3500).gain(0.6)]
);

$: arrange(
  [32, note("~")],
  [8, note("c2 c2 c2 c2 bb1 bb1 g1 g1").sound("sawtooth").lpf(120).gain(0.8)]
);

$: arrange(
  [40, s("~")],
  [8, s("bd*4").bank("RolandTR909").gain(1.1)]
);

$: arrange(
  [40, s("~")],
  [8, s("~ sd ~ [sd sd]").bank("RolandTR909").gain(1)]
);

$: arrange(
  [40, note("~")],
  [8, note("c2 c2 ~ c2 eb2 ~ bb1 g1").sound("sawtooth").lpf(100).gain(1)]
);

$: arrange(
  [40, note("~")],
  [8, note("c1 ~ c1 ~ eb1 ~ bb0 ~").sound("square").lpf(60).gain(0.8)]
);

$: arrange(
  [40, note("~")],
  [8, note("g5 eb5 c5 bb4 c5 eb5 g5 bb5").sound("square").lpf(3000).gain(0.8)]
);

$: arrange(
  [40, note("~")],
  [8, note("c6 ~ bb5 ~ g5 ~ eb5 ~").sound("square").lpf(4000).gain(0.4)]
);

$: arrange(
  [40, s("~")],
  [8, s("hh*32").bank("RolandTR909").gain(0.4)]
);

$: arrange(
  [40, s("~")],
  [8, s("cp*4").bank("RolandTR909").gain(0.55)]
);

$: arrange(
  [48, s("~")],
  [8, s("bd*4").bank("RolandTR909").gain(1.15)]
);

$: arrange(
  [48, s("~")],
  [8, s("~ sd ~ [sd sd]").bank("RolandTR909").gain(1)]
);

$: arrange(
  [48, note("~")],
  [8, note("c2 c2 c2 ~ bb1 bb1 g1 ~").sound("sawtooth").lpf(95).gain(1)]
);

$: arrange(
  [48, note("~")],
  [8, note("c1 ~ c1 ~ bb0 ~ g0 ~").sound("square").lpf(60).gain(0.85)]
);

$: arrange(
  [48, note("~")],
  [8, note("c5 eb5 g5 bb5 c6 bb5 g5 eb5").sound("square").lpf(3500).gain(0.85)]
);

$: arrange(
  [48, note("~")],
  [8, note("g5 bb5 c6 bb5 g5 eb5 c5 bb4").sound("triangle").lpf(4000).gain(0.4)]
);

$: arrange(
  [48, s("~")],
  [8, s("hh*32").bank("RolandTR909").gain(0.45)]
);

$: arrange(
  [48, s("~")],
  [8, s("cp*4").bank("RolandTR909").gain(0.65)]
);

$: arrange(
  [56, s("~")],
  [8, s("bd ~ ~ ~").bank("RolandTR909").gain(0.4)]
);

$: arrange(
  [56, note("~")],
  [8, note("c4 ~ eb4 ~ g4 ~ c5 ~").sound("triangle").lpf(1000).room(1).gain(0.25)]
);

$: arrange(
  [56, note("c3 ~ eb3 ~ g3 ~ bb2 ~").sound("sawtooth").lpf(250).room(1).gain(0.15)],
  [8, note("c3 ~ ~ ~").sound("sawtooth").lpf(180).room(1).gain(0.12)]
);
