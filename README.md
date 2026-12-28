# Hazard Pay: Form 9

**An Occult Systems Analyst's Year in Tier 1 Occult Support.**

A digital planner for 2027 that is also a game. You work the help desk at Section M, a small government office that handles tech support for things that shouldn't be on the network. Looking after your real life is how you play.

**[Open the planner](https://enoplague.github.io/form-9/)**. It's free, there's no account, and nothing to install.

![The Today page: two twenty-sided dice, the day's tickets, and an intake desk full of odd items](screenshot.png)

## What's in it
- **A daily roll.** You against the day, one twenty-sided die each. If you lose, a small real-life challenge fixes it.
- **Three small tickets a day**, such as "in bed by 11pm". Swap them, replace them with your own, or ignore them.
- **Habits, a week and month planner, and a diary** called the Duty Log. You can bring in a calendar as an .ics file.
- **A story that unfolds over the year**, with choices, puzzles and a new memo every Monday.
- **Night Shift**, a practice terminal: 42 command-line tickets in Bash and PowerShell, 32 Python lessons that run real Python in the page, and a 21-lesson "computational demonology" course about working well with AI.

## Put it on your phone
- **iPhone or iPad:** open the link in Safari, then tap **Share → Add to Home Screen**.
- **Android:** open the link in Chrome, then choose **Add to Home screen** from the menu.

After the first visit it works offline.

## Your data stays yours
Everything you write is kept in your own browser, and none of it is sent anywhere unless you turn on sync. There's no tracking and there are no ads. That also means clearing your browser's data erases your planner, so use **System → Export backup** now and then.

## Using it on more than one device
You can sync through a **private** GitHub repository of your own. In the app, open **System → Sync between devices** and follow the steps there. It takes about five minutes, once. The app refuses to sync to a public repository, so your diary can't end up in one by accident.

## Hosting your own copy
1. Create a public repository and upload every file from this one.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, pick **main** and **/ (root)**, and save.
3. Your copy will be at `https://YOUR-NAME.github.io/YOUR-REPOSITORY/`.

To update, upload the new files over the old ones. The app picks up the new version the next time it opens online.

## Credits
- The story, characters, art and code are original. The daily roll and the habit rewards were inspired by the SoloQ paper planners. This project isn't connected with SoloQ.
- Python runs on [Pyodide](https://pyodide.org) (Mozilla Public License 2.0). Calendar files are read by [ical.js](https://github.com/kewisch/ical.js) (Mozilla Public License 2.0).
- The demonology course takes its subjects from the free courses at [Claude Academy](https://academy.claude.com/courses). Its "Writing a binding" unit builds on the AI Fluency Framework by Rick Dakan, Joseph Feller and Anthropic, and is shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/).
