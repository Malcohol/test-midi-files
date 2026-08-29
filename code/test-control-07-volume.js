var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(0, 96);
var trk = new JZZ.MIDI.SMF.MTrk();
smf.push(trk);
trk.smfSeqName('Control 0x07 Volume Test')
  .smfCopyright('https://jazz-soft.net')
  .smfText('Testing the Channel Volume control.\n')
  .ch(0)
  .smfText('Default volume.')
  .noteOn('C5', 127).tick(96).noteOff('C5')
  .tick(96)
  .smfText('Volume at half.')
  .volume(64, 0)
  .noteOn('C5', 127).tick(96).noteOff('C5')
  .tick(96)
  .smfText('Volume at full.')
  .volume(127, 0)
  .noteOn('C5', 127).tick(96).noteOff('C5')
  .tick(96)
  .smfText('Thank you!');

TEST.write(smf);
TEST.play(smf);