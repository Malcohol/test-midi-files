var TEST = require('..');
var JZZ = require('jzz');
require('jzz-midi-smf')(JZZ);

var smf = new JZZ.MIDI.SMF(1, 96);
var trk0 = new JZZ.MIDI.SMF.MTrk();
var trk1 = new JZZ.MIDI.SMF.MTrk();
var trk2 = new JZZ.MIDI.SMF.MTrk();
smf.push(trk0);
smf.push(trk1);
smf.push(trk2);

// The LSB precedes the MSBs on other tracks at the same time.
trk0.smfSeqName('SMF0 file with channel events and notes on two tracks')
  .smfText('You should hear a single note.')
  .tick(48).volumeLSB(0, 1)
  .tick(240).smfEndOfTrack();

trk1.noteOn(0, 60, 100)
  .tick(48).volumeMSB(0, 32).damper(1, false)
  .tick(48).aftertouch(0, 60, 80)
  .tick(96).noteOff(0, 60, 64)
  .tick(48).smfEndOfTrack();

trk2.tick(48).volumeMSB(0, 80).damper(1, true)
  .tick(96).volumeMSB(0, 64).damper(1, false)
  .tick(48).smfEndOfTrack();

TEST.write(smf);
TEST.play(smf);
