# Content Development Guide

The quotes are in [`quotes/`](quotes), one JSON file per month. They are built into the site, so a change goes live with the next deploy.

## Format

Each file has one entry per day of the month:

```json
"02": {
  "text": "To be everywhere is to be nowhere.",
  "source": "Seneca, Letters 2.2",
  "question": "What one thing deserves your whole attention today?",
  "virtue": "wisdom"
}
```

- `source` names the author, the work and the passage.
- `question` ends with a question mark.
- `virtue` is `wisdom`, `courage`, `justice` or `temperance`.

Entries have no year, because each quote comes back on the same date every year. February has 29 entries. Holidays that move, such as Martin Luther King Jr. Day, Mother's Day, Memorial Day, Father's Day, Labor Day and Thanksgiving, need a check each year.

## Changing a Quote

1. Edit the entry in that month's file.
2. Run `npm test`. It fails on a missing day, an empty field, an unknown virtue or a repeated quote.

A day missing from a file shows the fallback quote.

## Content Goals

### Translation and Source Standards

Use modern, reputable translations as the default source for quote text. The app should feel ancient in wisdom, not antique in diction.

Preferred source editions:

| Source material | Preferred modern editions | Avoid as default |
|-----------------|---------------------------|------------------|
| Marcus Aurelius, *Meditations* | Gregory Hays, *Meditations* (Modern Library, 2002); Robin Waterfield, *Meditations: The Annotated Edition* (Basic Books, 2021/2022); Robin Hard, *Meditations with Selected Correspondence* (Oxford World's Classics, 2011) | George Long, Meric Casaubon, or other public-domain versions with "thou," "doth," "soever," etc. |
| Epictetus, *Discourses*, *Enchiridion/Handbook*, fragments | Robin Hard, *Discourses, Fragments, Handbook* (Oxford World's Classics, 2014); Robert Dobbin, *Discourses and Selected Writings* (Penguin, 2008); Anthony A. Long, *How to Be Free* (Princeton, 2018) for the *Enchiridion* | Elizabeth Carter, Thomas Wentworth Higginson, or older public-domain renderings unless no modern source is available |
| Seneca, *Letters* | Margaret Graver and A. A. Long, *Letters on Ethics: To Lucilius* (University of Chicago Press, 2015) | Older public-domain letter translations when they sound formal, Latinate, or sermon-like |
| Seneca, essays including *On Anger*, *On Providence*, *On the Shortness of Life*, *On Tranquility of Mind*, *On the Happy Life* | University of Chicago Press's Complete Works series, especially Robert A. Kaster and Martha C. Nussbaum, *Anger, Mercy, Revenge* (2010); Gareth D. Williams, *Selected Moral Dialogues* (2014); Elaine Fantham, Harry M. Hine, James Ker, and Gareth D. Williams, *Hardship and Happiness* (2014) | Clunky excerpted public-domain translations pulled from quote sites |
| Musonius Rufus | Cynthia King, *Musonius Rufus: Lectures and Sayings* (2011); Cora Lutz, *Musonius Rufus: "The Roman Socrates"* (1947/2020 reprint) when King is unavailable | Unsourced web summaries or paraphrases |
| Cleanthes, Zeno, Chrysippus, Hierocles, Posidonius, and other early Stoic fragments | A. A. Long and D. N. Sedley, *The Hellenistic Philosophers* (1987); Brad Inwood and Lloyd P. Gerson, *The Stoics Reader* (Hackett, 2008); Hans von Arnim/source-fragment references only with a readable modern translation | Victorian poetic translations selected only because they are easy to find online |
| Cato the Younger | Modern translations of Plutarch's *Life of Cato the Younger* and Lucan's *Civil War*, with the ancient witness named in the attribution | Internet quotation collections attributed only to "Cato" |

When using a copyrighted modern translation, work from an authorized copy or a legitimate preview available to the content producer. Keep each quote short enough for a daily quote app and cite the ancient work and passage in `source`; keep translator/source notes in the drafting review if needed.

### Original Translations

A new translation made for Memento Morning is also an approved source. It must be made from the Greek or Latin, not by rewording someone else's English version.

- Check the original wording and the passage number before adding a quote.
- Keep the meaning. Trim a passage only where the remaining sentence still says what the author said.
- When a saying survives only in a later author, name both: `Zeno of Citium, in Diogenes Laertius, Lives 7.23`.

### Quote Voice and Recitation

Prefer passages that can be read aloud naturally on the first try. A quote should land like a bell, not like homework.

Selection rules:

- Choose complete thoughts, not orphaned logical fragments. Reject lines like "If law, then are we fellow-citizens" unless the surrounding passage is supplied in a clear modern translation.
- Prefer concrete images, strong verbs, and human stakes: fire testing gold, attention returning to the present, anger losing its grip, duty to the common good.
- Prefer concise passages, usually 8-35 words. Longer quotes are acceptable only when their rhythm is clear and the sentence remains easy to speak.
- Avoid archaic diction: `thou`, `thee`, `thy`, `doth`, `hast`, `soever`, `whensoever`, `whereof`, `nought`, `straightway`, `yea`.
- Avoid stiff translation artifacts: inverted word order, unexplained parentheticals, bracketed glosses, fragmentary clauses, and punctuation that obscures how to recite the line.
- Do not modernize a quote by paraphrasing. If the available wording is ugly, choose a different real passage or a different modern translation of the same passage.
- Favor quotes that are inspiring without becoming self-help slogans. The line should still sound like Stoic philosophy: disciplined, humane, clear-eyed, and exact.

### Philosopher Coverage

Draw from the full breadth of stoic philosophy, not just the "big three." Aim for a mix across the year:

- **Marcus Aurelius** — Meditations
- **Seneca** — Letters, On the Shortness of Life, On Anger, On Providence, On Tranquility of Mind
- **Epictetus** — Discourses, Enchiridion, Fragments
- **Musonius Rufus** — Lectures
- **Cleanthes** — Hymn to Zeus, Fragments
- **Chrysippus** — Fragments
- **Zeno of Citium** — Fragments
- **Hierocles** — Elements of Ethics, fragments in Stobaeus
- **Posidonius** — Fragments
- **Cato the Younger** — as quoted by Plutarch, Lucan, etc.
- **Cicero** — On Duties and Stoic Paradoxes, where he sets out Stoic teaching. He was not a Stoic himself.

### Virtue Classification

Distribute the four virtues roughly evenly across any given month (~25% each). Many stoic quotes touch multiple virtues — use the **primary thrust** of the quote to classify it. Ask: "What is this quote most directly asking the reader to do?"

**Wisdom** (sophia/prudentia) — seeing things clearly

Assign when the quote is primarily about how to *think*: judgment, discernment, perspective, distinguishing what is and isn't in our control, understanding the nature of things, learning from experience, seeing past illusion.

Keywords/themes: perception, judgment, knowledge, understanding, truth, opinion, reason, nature of things, what is vs. what appears, learning, attention, awareness.

Examples: examining your assumptions, recognizing what you can't control, choosing where to direct attention, understanding impermanence.

**Courage** (andreia/fortitudo) — acting despite difficulty

Assign when the quote is primarily about the will to *act rightly under pressure*: enduring hardship, facing fear, speaking uncomfortable truth, persisting through adversity, accepting mortality, taking risks for what matters.

Keywords/themes: fear, death, adversity, endurance, persistence, hardship, boldness, pain, loss, risk, standing firm, difficulty, struggle, resolve.

Examples: confronting fear of death, enduring suffering without complaint, doing what's right when it's hard, not shrinking from difficulty.

**Justice** (dikaiosyne/iustitia) — duty to others

Assign when the quote is primarily about how we *relate to other people*: fairness, kindness, community, forgiveness, generosity, social responsibility, treating others well, fulfilling obligations, contributing to the common good.

Keywords/themes: others, community, humanity, kindness, forgiveness, duty, service, fairness, harm, anger toward others, relationships, common good, citizenship.

Examples: forgiving someone who wronged you, acting for the common good, treating others as rational beings, fulfilling your role in community.

**Temperance** (sophrosyne/temperantia) — mastery over oneself

Assign when the quote is primarily about *self-governance*: restraint, moderation, discipline, controlling desires and impulses, simplicity, not being enslaved by pleasure or emotion, maintaining composure.

Keywords/themes: desire, pleasure, restraint, moderation, excess, discipline, self-control, impulse, appetite, simplicity, composure, emotion management, habit.

Examples: resisting temptation, living simply, not being ruled by anger or desire, practicing daily discipline, moderating consumption.

**When virtues overlap** — and they often will — use this tiebreaker:

1. If the quote is about *understanding* something → **wisdom**
2. If the quote is about *enduring or facing* something hard → **courage**
3. If the quote is about *other people* → **justice**
4. If the quote is about *restraining yourself* → **temperance**

When still ambiguous, prefer the virtue that is currently underrepresented in the month.

### Holidays and Significant Dates

Align quotes with meaningful dates when possible:

- **New Year's Day** (Jan 1) — fresh starts, intention
- **Martin Luther King Jr. Day** (3rd Mon in Jan) — justice, moral courage
- **Presidents' Day** (3rd Mon in Feb) — leadership, duty
- **Memorial Day** (last Mon in May) — sacrifice, courage
- **Juneteenth** (Jun 19) — justice, freedom
- **Independence Day** (Jul 4) — freedom, self-governance
- **Labor Day** (1st Mon in Sep) — discipline, craft
- **Veterans Day** (Nov 11) — courage, duty
- **Thanksgiving** (4th Thu in Nov) — gratitude, temperance
- **Winter Solstice** (Dec 21) — endurance, reflection
- **Christmas** (Dec 25) — generosity, community
- **Stoic Week** (typically October) — themed daily content

Also consider seasonal themes — renewal in spring, endurance in winter, gratitude in autumn.

## Quality Checklist

Before finalizing a month:

- [ ] Attributions include the specific work and passage when known
- [ ] Quote text comes from a preferred modern translation, an original translation, or another explicitly approved readable source
- [ ] Quotes pass the read-aloud test: clear, complete, recitable, and free of archaic diction
- [ ] Questions are short and answerable, not statements
- [ ] No duplicate quotes across batches
- [ ] Philosopher mix is varied (not 90% Marcus Aurelius)
- [ ] Virtue distribution is roughly balanced across the month
- [ ] Holiday-adjacent dates have thematically appropriate quotes
