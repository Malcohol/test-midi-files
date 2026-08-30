var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(0, 96);
var trk = new JZZ.MIDI.SMF.MTrk();
smf.push(trk);

trk.smfSeqName('Control 0x0B Expression Swell Test')
  .smfCopyright('https://jazz-soft.net')
  .smfText('Testing coarse, fine and staggered Channel Expression updates.\n')
  .ch(0)
  .program(16)
  .smfText('Coarse expression (MSB only), one sine wave.')
  .noteOn('C5', 127);

var steps = 32;
var i;
for (i = 0; i < steps; i++) {
  trk = trk.send([0xB0, 0x0B, toMsb(sine14(i, steps))]).tick(6);
}

trk = trk.ch(0).noteOff('C5')
  .tick(96)
  .smfText('Fine expression (MSB+LSB together), one sine wave.')
  .noteOn('D5', 127);

for (i = 0; i < steps; i++) {
  var fineValue = sine14(i, steps);
  trk = trk.send([0xB0, 0x0B, toMsb(fineValue)])
    .send([0xB0, 0x2B, toLsb(fineValue)])
    .tick(6);
}

trk = trk.ch(0).noteOff('D5')
  .tick(96)
  .smfText('Staggered expression (MSB then LSB), one sine wave.')
  .noteOn('E5', 127);

for (i = 0; i < steps; i++) {
  var staggeredValue = sine14(i, steps);
  trk = trk.send([0xB0, 0x0B, toMsb(staggeredValue)])
    .tick(3)
    .send([0xB0, 0x2B, toLsb(staggeredValue)])
    .tick(3);
}

trk = trk.ch(0).noteOff('E5')
  .tick(96)
  .smfText('Thank you!');

function sine14(index, numSteps) {
  return Math.round((Math.sin(index * Math.PI * 2 / numSteps) + 1) * 8191.5);
}

function toMsb(value14) {
  return (value14 >> 7) & 0x7f;
}

function toLsb(value14) {
  return value14 & 0x7f;
}

TEST.write(smf);
TEST.play(smf);