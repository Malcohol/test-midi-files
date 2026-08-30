var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(0, 96);
var trk = new JZZ.MIDI.SMF.MTrk();
smf.push(trk);

trk.smfSeqName('Control 0x0B Expression Staggered Test')
  .smfCopyright('https://jazz-soft.net')
  .smfText('Testing staggered Channel Expression updates with a linear swell.\n')
  .ch(0)
  .program(16)
  .noteOn('C5', 127);

// Defined so that every second event adjusts either the MSB or the LSB
var increment = 1 << 6;
// Span the range.
var steps = (1 << 14) / increment;

var value14 = 0;
while (value14 < 0x3fff) {
  trk = trk.send([0xB0, 0x0B, toMsb(value14)]).tick(3);
  value14 += increment;
  trk = trk.send([0xB0, 0x2B, toLsb(value14)]).tick(3);
  value14 += increment;
}
// Maximum
trk = trk.send([0xB0, 0x2B, 0x7f]).tick(96);

trk = trk.ch(0).noteOff('C5')
  .tick(96)
  .smfText('Thank you!');

function toMsb(value14) {
  return (value14 >> 7) & 0x7f;
}

function toLsb(value14) {
  return value14 & 0x7f;
}

TEST.write(smf);
TEST.play(smf);