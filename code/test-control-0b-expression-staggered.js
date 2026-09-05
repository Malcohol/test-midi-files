var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(0, 96);
var trk = new JZZ.MIDI.SMF.MTrk();
smf.push(trk);

trk.smfSeqName('Control 0x0B Expression Staggered Test')
  .smfCopyright('https://jazz-soft.net')
  .smfText('Testing staggered Channel Expression updates.\n')
  .ch(0)
  .program(16)
  .noteOn('C5', 127);

// MSB and LSB events separated by time intervals.
trk = trk.send([0xB0, 0x0B, 0x20]).tick(12);
trk = trk.send([0xB0, 0x2B, 0x01]).tick(12);
trk = trk.send([0xB0, 0x0B, 0x40]).tick(12);
trk = trk.send([0xB0, 0x2B, 0x02]).tick(12);
trk = trk.send([0xB0, 0x0B, 0x60]).tick(12);
trk = trk.send([0xB0, 0x2B, 0x03]).tick(96);

trk = trk.ch(0).noteOff('C5')
  .tick(96)
  .smfText('Thank you!');

TEST.write(smf);
TEST.play(smf);