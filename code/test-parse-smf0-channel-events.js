var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(0, 96);
var trk = new JZZ.MIDI.SMF.MTrk();
smf.push(trk);

trk.smfSeqName('SMF0 file with channel events and notes on two tracks')
  .smfText('You should hear notes on two tracks.')
  .tick(24).volumeMSB(0, 32)
  .tick(24).noteOn(0, 60, 100)
  .tick(24).volumeLSB(0, 1)
  .tick(24).noteOn(1, 64, 100)
  .tick(24).pitchBend(0, 8192)
  .tick(24).noteOff(0, 60, 64)
  .tick(24).noteOff(1, 64, 64)
  .tick(24).smfEndOfTrack();

TEST.write(smf);
TEST.play(smf);
