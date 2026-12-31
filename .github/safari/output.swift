// Makes BlackHole the default input and output.
import CoreAudio
func address(_ s: AudioObjectPropertySelector) -> AudioObjectPropertyAddress { AudioObjectPropertyAddress(mSelector: s, mScope: kAudioObjectPropertyScopeGlobal, mElement: 0) }
let system = AudioObjectID(kAudioObjectSystemObject)
var a = address(kAudioHardwarePropertyTranslateUIDToDevice)
var uid = "BlackHole2ch_UID" as CFString
var device = AudioObjectID(0)
var size = UInt32(MemoryLayout<AudioObjectID>.size)
let found = withUnsafeMutablePointer(to: &uid) { AudioObjectGetPropertyData(system, &a, UInt32(MemoryLayout<CFString>.size), $0, &size, &device) }
print("found \(found), device \(device)")
for s in [kAudioHardwarePropertyDefaultInputDevice, kAudioHardwarePropertyDefaultOutputDevice, kAudioHardwarePropertyDefaultSystemOutputDevice] {
  var b = address(s)
  print("set \(AudioObjectSetPropertyData(system, &b, 0, nil, size, &device))")
}
