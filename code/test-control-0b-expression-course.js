var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(0, 96);
var trk = new JZZ.MIDI.SMF.MTrk();
smf.push(trk);

trk.smfSeqName('Control 0x0B Expression Coarse Test')
  .smfCopyright('https://jazz-soft.net')
  .smfText('Testing coarse Channel Expression updates with a linear swell.\n')
  .ch(0)
  .program(16)
  .noteOn('C5', 127);


var increment = 1;
// Span the range.
var steps = (1 << 7) / increment;

var value7 = 0;
while (value7 <= 0x7f) {
  trk = trk.send([0xB0, 0x0B, value7]).tick(6);
  value7 += increment;
}
// Maximum (in this case, the last event is repeated)
trk = trk.send([0xB0, 0x0B, 0x7f]).tick(96);

trk = trk.ch(0).noteOff('C5')
  .tick(96)
  .smfText('Thank you!');

TEST.write(smf);
TEST.play(smf);