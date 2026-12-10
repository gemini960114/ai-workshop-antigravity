# Unit 09: Team Project — Locate a Sound: Which Pen Is the Coughing Pig In?

> 🌐 **Language**: English | [繁體中文](README.zh-TW.md)

Every earlier unit had steps and expected results. This one does not. Each team uses a few phones and one laptop to design and build a system that "hears where a sound came from": when it hears a cough, it says which pen the cough came from. This page gives you the scenario, a paper, clues, and cautions. Your team decides the method and how far to go.

> 📥 **Unit Slides**: [Download 09-sound-localization.pptx](https://github.com/gemini960114/ai-workshop-antigravity/raw/main/PPTX/09-sound-localization.pptx) (15 slides, with speaker notes; Chinese only, no English version yet)

> 🎬 **Tutorial Video**: [Unit 09 | Team Project: Locate a Sound](https://youtu.be/1ZrlVmRaub8) (YouTube, 4 min 49 sec, English narration with English subtitles; [Chinese version](https://youtu.be/g_-fL8TNlGk))

> 📝 This is an open-ended project with no single right answer. As a guide, half a day (about 3 hours) is enough for Levels 1–2, and a full day lets you try Levels 3–4.

| Section | What it covers |
| :--- | :--- |
| [The scenario: coughs in a pig barn](#the-scenario-coughs-in-a-pig-barn) | Why it matters which pen is coughing |
| [The classroom task and how it is checked](#the-classroom-task-and-how-it-is-checked) | Pens taped on the classroom floor, and how to test |
| [Teams, equipment, and roles](#teams-equipment-and-roles) | What to bring and who does what |
| [Read these first](#read-these-first) | One paper and one reference implementation |
| [Suggested levels](#suggested-levels) | Start simple and work up one level at a time |
| [Starter prompts](#starter-prompts) | Read the paper, pin down requirements, agree on interfaces, simulate, analyze the log |
| [Clues: open only when stuck](#clues-open-only-when-stuck) | Pitfalls others have already hit |
| [Cautions](#cautions) | Biosecurity, privacy, volume, licenses |
| [References](#references) | Papers, tools, sound sources |

> [!IMPORTANT]
> Use Antigravity's **Open Folder** to open the `09-ai-workshop-sound-localization` folder. Put your team's code in `project/` and your documents in `docs/` inside this folder.

## Why the AI Can't Do This for You

The AI can write the code, but it doesn't know where a sound in your classroom came from. The answer exists only in the real world, and your phones have to measure it. In this project, **the AI writes the code; your team designs the experiments, collects the data, and decides what is right**.

---

## The Scenario: Coughs in a Pig Barn

Respiratory disease is a common problem on pig farms, and coughing is one of its early signs. But barns are large and hold many pigs, and nobody can stand there listening all day.

- Since the 2000s, teams at KU Leuven in Belgium and elsewhere have hung microphones in pig barns so computers can recognize coughs automatically.
- Some studies went further and used the **differences in arrival time** of the same cough at several microphones to work out where it came from. The goal is to treat only the pigs in that pen instead of medicating the whole barn.
- A 2007 study located coughs with 7 microphones hung 1.2 m above the floor. The average error was about ±61 cm along the barn's long side and ±34 cm along the short side. The authors considered this good enough, because **what matters is finding the pen the sick pig is in, not necessarily the pig itself**.
- This research has grown into commercial systems such as [SoundTalks](https://www.soundtalks.com/en). In Taiwan, a National Taiwan University team has used a patrol cart that combines video and sound to recognize pig coughs ([iThome report](https://www.ithome.com.tw/news/147250), in Chinese).

---

## The Classroom Task and How It Is Checked

**The space**: Mark 6 "pens" on the classroom floor with masking tape, for example 2 rows × 3 pens, each 1.5 m × 1.5 m, numbered A1–A3 and B1–B3.

**The system**:

- **One phone is the "coughing pig"**: it sits in one pen and plays a cough. You decide how often it coughs and what sound it plays.
- **The other phones are microphones**: place them around or above the pens wherever you think works best.
- **The laptop** runs the server and shows the result. At minimum, it shows which pen is coughing.

**Suggested checks** (the instructor may adjust them):

1. **Location test**: The instructor or another team puts the coughing pig in a random pen, and your system names the pen. Do this 10 times and record how many are right.
2. **Interference test** (only needed for Level 4): When someone talks, claps, or shuts a door, the system should not count it as a cough.
3. **3-minute presentation**: How the system works, where it goes wrong most often, and why. Teams that want a challenge can use Remotion from Unit 08 to make a 1-minute video of their results.

---

## Teams, Equipment, and Roles

**Teams of 4–5 people**, with:

- One phone per person. Mixing iPhone and Android is fine. Phones need internet access and are best kept plugged in.
- One laptop to run the server, show results, and run Antigravity.
- A tape measure and masking tape. Phone stands or paper cups help keep phones upright.
- A cough sound: [`example/`](example/) includes four 5-second real pig-barn cough clips (`pig_cough_01.wav`–`pig_cough_04.wav`, excerpted from aSwine; see [`example/README.md`](example/README.md)). You can also test with human coughs, record your own, or download a public dataset from [References](#references). The locating method doesn't depend on whether a human or a pig is coughing.

**Suggested roles**:

| Role | Responsible for |
| --- | --- |
| Phone app | Turning on the microphone, listening continuously, detecting sound events, reporting their time and loudness |
| Server | Letting phones join, collecting their reports, matching reports of "the same sound" from different phones |
| Locating | Turning time differences or loudness into a position, then into a pen |
| Display and experiments | The pen map, the result display, measuring positions, keeping the experiment log |

Each person uses their own AI to build their own part. **Before anyone builds, the whole team agrees on the messages that pass between the phones and the server** and writes them in `docs/protocol.md`. Everyone builds to the same agreement, so the parts fit together at the end. To have several people change the same project at once, put it on GitHub as in Unit 05 (initialize git inside `project/` or in a new folder outside the course folder so this folder's `.gitignore` doesn't ignore your files): one person creates the repo, the others clone it, and each person changes only the folder they own.

---

## Read These First

1. **The BeepBeep paper** ([PDF](https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf)): two phones that are not time-synchronized can still measure the distance between them with sound, to within about 1–2 cm over ten meters. This is the key idea of the whole project.
2. **beep-locator** ([blog post](https://simonwillison.net/2026/nov/9/mysterious-beeps), [GitHub](https://github.com/simonw/beep-locator)): a complete system Simon Willison built with an AI coding agent to find the source of a mysterious beep in his home. Phones and laptops join by scanning a QR code, map each other's positions by beeping at each other, and then locate the beep from time differences, to within about 40 cm.
   - You may read it and borrow its code (Apache-2.0 license; keep the license notice and credit the source).
   - But the goal is different: it looks for a beep at a fixed pitch, while you are looking for coughs that differ every time, and you must answer "which pen".
3. **Pig cough localization research**: see Silva et al. (2008) and Exadaktylos et al. (2007, 2008) in [References](#references).

---

## Suggested Levels

The pass conditions are suggestions; each team can discuss changes with the instructor.

| Level | Goal | Pass condition |
| --- | --- | --- |
| **0. Getting started** | Phones join by scanning a QR code, and the laptop shows each phone's live loudness | Every phone's microphone responds |
| **1. The loudest pen** | Start with 3 pens and one phone in each; the phone that hears the loudest sound marks the pen | 8 right out of 10 |
| **2. Measure a distance** | Measure the distance between two phones the BeepBeep way | Within 10 cm of the tape measure |
| **3. Locate by time difference** | 6 pens and fewer microphones than pens; compute the position from arrival-time differences, then the pen | 7 right out of 10 |
| **4. Listen only for coughs** | Tell coughs apart from talking, clapping, and doors; locate only coughs and count coughs per pen | Interfering sounds are not counted as coughs |
| **Bonus** | Work out phone positions automatically without a tape measure; a cough heat map; a results video made with Remotion | Your choice |

> [!TIP]
> Level 1 is a genuinely practical design: a real barn can also put one microphone in each pen, but more pens mean more microphones and more wiring. Level 3 asks the real question: **can fewer microphones do the same job?**

---

## Starter Prompts

Don't copy them blindly; adapt them to your team first.

**Understand the paper**

```text
Download https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf into papers/, read it, and explain in plain words:
1. Why can two phones that are not time-synchronized still measure the distance between them? Draw a timeline that explains its formula.
2. If we want to "find which pen a cough came from", which parts of this method can we use as is, and which must change?
Don't write any code yet.
```

**Understand the reference implementation** (the Unit 07 way)

```text
Use git clone to download https://github.com/simonw/beep-locator into reference/, but don't install or run it. After reading it, explain in plain words how it works out each phone's position, how it locates a beep, and how it rejects unreasonable results. Which parts could we use in our pig-pen project, and which must change?
```

**Pin down the requirements**

```text
/grill-me Our team wants to use 4 phones and a laptop to build a system that finds "which pen is coughing": 6 pig pens are taped on the classroom floor, one phone plays a cough, and the other phones are microphones. Ask me questions one at a time to clarify our requirements and constraints, then write them up as docs/requirements.md. Don't write any code yet.
```

**Agree on interfaces and split the work**

```text
/plan Based on docs/requirements.md, propose a system architecture: what the phone web page, the server, and the locating program each do, and what messages they send each other. Write the message format (with JSON examples) as docs/protocol.md, and list the work each person can do separately. Show me the plan first and write the document only after I approve it. Don't write any code yet.
```

**Build your own part** (the phone app as an example)

```text
Following docs/protocol.md, build only the phone app: after the web page turns on the microphone it keeps listening, and when it detects a sound event it reports the sample number in this phone's own recording and the loudness. Put the code in project/phone/ and don't change any other folder. When done, tell me how to test it on a phone.
```

**Simulate first, then test for real**

```text
Without phones for now: use Python and pyroomacoustics to simulate a 6 m × 4 m classroom, with the 6 pens and 4 microphones placed as in docs/requirements.md. Play one cough in each pen, run our locating program to compute the pen, and list whether each pen came out right.
```

**Analyze the experiment log**

```text
Here is the log of our 10 tests (actual pen, system answer, microphone positions, conditions at the time). Put it in a table, compute the accuracy, analyze which pens are wrong most often and why, and suggest the single thing to change next.
```

---

## Clues: Open Only When Stuck

Try on your own first and open these when you get stuck. Each one is a pitfall that others (including the authors of BeepBeep and beep-locator) have already hit.

### Phones and Browsers

<details>
<summary>The phone won't turn on its microphone?</summary>

- Browsers allow the microphone only on HTTPS pages (except `localhost` on your own computer), so a phone opening the laptop at `http://192.168.x.x` is blocked.
- The simplest fix is a Cloudflare Quick Tunnel: run `cloudflared tunnel --url http://localhost:8000` on the laptop (use your server's port). You get an `https://….trycloudflare.com` URL; turn it into a QR code for the phones to scan.
- A Quick Tunnel needs no account but is meant only for testing: the URL changes every time, and anyone who knows it can connect.
- Check first that the classroom network doesn't block Cloudflare.

</details>

<details>
<summary>The recording sounds odd, as if the beep was removed?</summary>

- For video calls, browsers by default cancel echo, suppress noise, and adjust the volume automatically. These steps destroy the signal you need for locating.
- Turn them off when you open the microphone: `echoCancellation: false`, `noiseSuppression: false`, `autoGainControl: false`.
- Use an AudioWorklet to get the raw audio samples.

</details>

<details>
<summary>iPhone pitfalls</summary>

- The user must tap a button before the page can play or record sound.
- When the screen turns off, the page stops listening. Use the Screen Wake Lock API to keep the screen on, and request it again after switching back from another app.
- The sample rate may be 44.1 kHz or 48 kHz: convert time with each phone's own rate.
- Treat each phone as one microphone. Phones have several microphones, but browsers usually provide only one channel.

</details>

### Time and Distance

<details>
<summary>Why not use the phone's clock to time sounds?</summary>

- Sound travels about 343 m per second, so a 1 ms timing difference is a 34 cm distance difference.
- Syncing phone clocks over the network is usually off by several to tens of milliseconds, which is several meters.
- So measure a sound's arrival time as "which sample of this phone's own recording" it arrived at. Don't use `Date.now()` or the time the server received a message. One sample at 48 kHz is about 0.7 cm, which is precise enough.

</details>

<details>
<summary>The BeepBeep formula</summary>

A beeps first, then B, and both phones record the whole time. Each phone looks only at its own recording:

- A measures ΔA: the gap from hearing its own beep to hearing B's beep.
- B measures ΔB: the gap from hearing A's beep to hearing its own beep.
- **Distance ≈ speed of sound × (ΔA − ΔB) ÷ 2**, plus the average of the two phones' speaker-to-microphone distances (a few cm).

The difference between the two clocks and the playback delays cancel out. This is Equation 7 in the paper.

</details>

<details>
<summary>How do you line up recordings from different phones?</summary>

- To locate a cough, you compare when the same sound reached each phone, but each phone's sample numbers start from a different point.
- One idea: during calibration, each phone beeps in turn and everyone records it. If you know (or have measured) the distances between the phones, you can work out the time offsets between their recordings.
- Each phone's clock runs slightly fast or slow, which adds up to tens of centimeters of error within minutes, so recalibrate regularly. Recalibrate whenever any phone moves.

</details>

### Sound Signals

<details>
<summary>How do you find where a beep or a cough is in a recording?</summary>

- **Calibration beeps**: use a chirp (a sweep in pitch; BeepBeep uses 2–6 kHz). Cross-correlate the recording with the original signal, and the highest peak is the arrival time. This is far more precise than watching loudness.
- **Coughs**: each one is different, so there is no template to match. First find the event by a sudden rise in loudness, then run GCC-PHAT on the clips two phones recorded to get the time difference.
- **Echoes**: classrooms echo a lot, and the highest peak is not always the sound that arrived first. Look for the first peak that is high enough.

</details>

<details>
<summary>How do you reject wrong results?</summary>

- **Physics check**: the difference in distance from a sound to two phones can't be larger than the distance between those phones. If it is, you have an echo or a mismatched sound, so drop it.
- **One extra microphone**: use it to check whether the answer stays consistent.
- **Majority vote**: the same "pig" coughs several times, so take the most common answer.

</details>

<details>
<summary>What to watch for when using loudness</summary>

- Doubling the distance lowers loudness by about 6 dB (outdoors; indoor echoes shrink the difference).
- Every phone's microphone has a different sensitivity, so you can't compare the decibels of two phones directly. Compare changes on the same phone, or first calibrate each phone with the same sound.
- The direction a phone faces, and whether a hand or a table blocks it, also changes loudness. The pig barn studies likewise found that each microphone heard coughs differently and had to be tuned separately.

</details>

<details>
<summary>How do you tell coughs from other sounds?</summary>

- Google's MediaPipe Audio Classifier (the YAMNet model) recognizes 521 kinds of sound in the browser, including "Cough", "Pig", and "Oink".
- Note: its "Cough" class was trained mostly on human coughs, so check for yourself how well it hears pig coughs.
- You can also start with simple rules: a cough is short, sudden, and spread across many pitches, unlike the continuous sound of speech.

</details>

### Placement and the Classroom

<details>
<summary>How should you place the phones?</summary>

- Locating on a flat floor needs at least 3 microphones; 4 are better (the extra one helps reject mistakes).
- Don't put them in a straight line. A source inside the area the microphones surround is located best; outside it, errors grow quickly.
- Keep phones 1–3 m apart, and measure their positions with the tape measure to use as the "right answer".
- With pens 1.5 m wide, an error under half a pen (about 75 cm) usually still gives the right pen.

</details>

<details>
<summary>Many teams share one classroom and the sounds interfere. What now?</summary>

- Give each team its own pitch range for calibration beeps (for example, Team 1 uses 2–3 kHz and Team 2 uses 3.5–4.5 kHz), and have each team's detector accept only its own range.
- Coughs can't be split by pitch range: take turns for the formal tests, or spread out to the corners of the room and the hallway.
- Don't turn the volume all the way up.

</details>

### Testing and Debugging

<details>
<summary>Can you test the algorithm without phones?</summary>

- Yes. Python's pyroomacoustics can simulate classroom echoes and the positions of microphones and the sound source, producing "the sound each microphone receives". Check your locating program on the computer first.
- You can also save one test's recordings as files (kept only on your team's computer) and analyze the same data again and again, instead of retesting every time you change the code.

</details>

<details>
<summary>Log every test</summary>

- Experiment log: time, actual pen, system answer, microphone positions, conditions at the time (was someone talking? did a phone move?).
- Change one thing at a time and test again, so you know which change helped.

</details>

---

## Cautions

- **Biosecurity**: Don't go into a real pig barn to record. Pig farms have strict biosecurity rules (for example, against African swine fever), and visitors can carry disease in. Public datasets or coughs you record yourself are enough.
- **Privacy**: Phone microphones also pick up classroom conversations. Record only the clips you need, don't upload them to outside services, and delete them after practice. Tell the people around you before you start listening.
- **Tunnel URLs**: anyone who knows a Quick Tunnel URL can connect. Share it only with your team, and shut the tunnel down after class.
- **Volume and hearing**: Don't play beeps at full volume or right next to anyone's ear. Very high pitches (above 15 kHz) are audible and grating to some people, so avoid them.
- **Licenses**: ESC-50 is CC BY-NC 3.0 and aSwine (the pig cough clips in [`example/`](example/)) is CC BY-NC 4.0 (no commercial use; credit required—see [`example/README.md`](example/README.md)). If you borrow beep-locator code, keep its Apache-2.0 license notice.
- **This is a learning project**: leave judgments about real pigs' health to a veterinarian.

---

## References

### Papers

- Peng, C., Shen, G., Zhang, Y., Li, Y., & Tan, K. (2007). BeepBeep: A High Accuracy Acoustic Ranging System using COTS Mobile Devices. *ACM SenSys '07*. [DOI](https://doi.org/10.1145/1322263.1322265) · [PDF](https://www.cs.purdue.edu/homes/chunyi/pubs/sensys106-beepbeep.pdf)
- Silva, M., Ferrari, S., Costa, A., Aerts, J.-M., Guarino, M., & Berckmans, D. (2008). Cough localization for the detection of respiratory diseases in pig houses. *Computers and Electronics in Agriculture*, 64(2), 286–292. [DOI](https://doi.org/10.1016/j.compag.2008.05.024)
- Exadaktylos, V., Silva, M., Aerts, J.-M., Taylor, C. J., Ferrari, S., Guarino, M., & Berckmans, D. (2007). Online recognition and localisation of sick pig cough sounds. *ISAH 2007*, 615–620. [PDF](https://www.isah-soc.org/userfiles/downloads/proceedings/Proc_ISAH_2007_Volume_II/111_Exadaktylos.pdf)
- Exadaktylos, V., Silva, M., Ferrari, S., Guarino, M., Taylor, C. J., Aerts, J.-M., & Berckmans, D. (2008). Time-series analysis for online recognition and localization of sick pig (*Sus scrofa*) cough sounds. *The Journal of the Acoustical Society of America*, 124(6), 3803–3809. [DOI](https://doi.org/10.1121/1.2998780)
- Exadaktylos, V., Silva, M., Aerts, J.-M., Taylor, C. J., & Berckmans, D. (2008). Real-time recognition of sick pig cough sounds. *Computers and Electronics in Agriculture*, 63(2), 207–214. [DOI](https://doi.org/10.1016/j.compag.2008.02.010)
- Guarino, M., Jans, P., Costa, A., Aerts, J.-M., & Berckmans, D. (2008). Field test of algorithm for automatic cough detection in pig houses. *Computers and Electronics in Agriculture*, 62(1), 22–28. [DOI](https://doi.org/10.1016/j.compag.2007.08.016)
- Lagua, E. B., et al. (2023). Artificial Intelligence for Automatic Monitoring of Respiratory Health Conditions in Smart Swine Farming. *Animals*, 13(11), 1860. [DOI](https://doi.org/10.3390/ani13111860) (open-access review)
- Knapp, C., & Carter, G. (1976). The generalized correlation method for estimation of time delay. *IEEE Transactions on Acoustics, Speech, and Signal Processing*, 24(4), 320–327. [DOI](https://doi.org/10.1109/TASSP.1976.1162830) (the original GCC-PHAT paper)

### Implementation References

- Simon Willison: [Locating the source of a mysterious beep with Claude](https://simonwillison.net/2026/nov/9/mysterious-beeps) · [beep-locator (GitHub)](https://github.com/simonw/beep-locator)
- MDN: [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) · [MediaTrackConstraints](https://developer.mozilla.org/en-US/docs/Web/API/MediaTrackConstraints) · [AudioWorklet](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet) · [Screen Wake Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API)
- [Cloudflare Quick Tunnels](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/)
- [MediaPipe Audio Classifier (Web)](https://developers.google.com/edge/mediapipe/solutions/audio/audio_classifier)
- [pyroomacoustics](https://pyroomacoustics.readthedocs.io/en/pypi-release/) (MIT license)

### Sound Sources

- [aSwine Audio Dataset](https://github.com/andremsouza/aswine): ~15 hours of real pig-barn audio recordings (16 kHz `.wav`) and annotations from the University of São Paulo (USP), including "TosseEspirro" (coughing/sneezing), CC BY-NC 4.0, available for direct download; [`example/`](example/) in this unit includes four 5-second excerpts for classroom testing.
- [ESC-50](https://github.com/karolpiczak/ESC-50): 2,000 five-second environmental sound clips, including "Pig" (pig sounds) and "Coughing" (human coughs), CC BY-NC 3.0.
- [AudioSet](https://research.google.com/audioset/): Google's sound categories, including "Cough", "Pig", and "Oink"; YAMNet was trained on it.
- [Pig Cough Audio Recordings and Annotations (Zenodo)](https://doi.org/10.5281/zenodo.23767171): 100 annotated pig cough recordings, CC BY 4.0; you must sign in and request access to download the files.

### Industry and News

- [SoundTalks](https://www.soundtalks.com/en): a pig respiratory health monitoring system that grew out of KU Leuven research.
- Farmers Weekly (2024) [report](https://fwi.co.uk/livestock/pigs/pig-tech-promises-5-day-advantage-detecting-coughs): each SoundTalks monitor has a microphone plus temperature and humidity sensors and covers a radius of about 10 m; the vendor says it can spot problems up to 5 days earlier.
- iThome (2021) [report](https://www.ithome.com.tw/news/147250) (in Chinese): a National Taiwan University team uses a patrol cart that combines video and sound to recognize pig coughs.

---

## What This Project Practices

- Real-world answers come only from measurement: the AI writes the code, and your team designs experiments, collects data, and decides what is right.
- Read a paper to find a method first, then ask the AI to build it; keep asking when something is unclear.
- Teamwork needs agreed interfaces first, so each person's AI can work separately and the parts fit together at the end.
- Failures are data too: log them, change one thing at a time, and test again.

## Next Step

This is the last unit. Every prompt from the course is collected in the Prompt Cheat Sheet.
