// Prints the level of the default input for two seconds.
import AVFoundation
let engine = AVAudioEngine()
let input = engine.inputNode
let format = input.outputFormat(forBus: 0)
var sum = 0.0, count = 0.0, peak = 0.0
input.installTap(onBus: 0, bufferSize: 4096, format: format) { b, _ in
  guard let d = b.floatChannelData else { return }
  for i in 0..<Int(b.frameLength) { let x = Double(d[0][i]); sum += x * x; count += 1; peak = max(peak, abs(x)) }
}
do { try engine.start() } catch { print("no recording: \(error)"); exit(0) }
RunLoop.main.run(until: Date(timeIntervalSinceNow: 2))
engine.stop()
print(String(format: "rms %.4f, peak %.4f, %.0f samples at %.0f Hz", (sum / max(1, count)).squareRoot(), peak, count, format.sampleRate))
