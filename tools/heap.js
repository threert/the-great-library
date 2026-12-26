// What happens to a three.js program near 4 GB? Live numbers in the script's own heap, 128 MiB at a time, up to 7 GiB.
//
// In a browser: open a new tab and paste this into its console. Save your work first: the tab may die.
// In ThreeRT, once tools/play.sh has run: out/run/play/threert-hybrid --script tools/heap.js --frames 1 --timeout 5
{
  const MOST = 7,
    keep = [];
  let gib = 0;
  try {
    while (gib < MOST) {
      const a = new Array(1 << 24);
      for (let i = 0; i < a.length; i++) a[i] = i + 0.5;
      keep.push(a);
      gib += 0.125;
      if (gib % 0.5 === 0) console.log(`${gib} GiB of live JavaScript`);
    }
    const whole = keep.every(a => a[a.length - 1] === a.length - 0.5);
    console.log(whole ? `All ${gib} GiB still there` : "Something is missing");
  } catch (e) {
    console.log(`Stopped at ${gib} GiB: ${e}`);
  }
}
