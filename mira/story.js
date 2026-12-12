/* Story text adapted from MIRA_Revised_Draft.md. */
const STORY = {
  "prologue": {
    "chapter": "PROLOGUE",
    "body": "Subject 04 is part of an experimental developmental-intelligence program.\n\nUnlike conventional artificial intelligence systems, she was not given a finished personality. She develops gradually through memory, education, environmental feedback, and human interaction.\n\nYour role is to supervise that development.\n\nResearchers have not determined whether the behavior produced by the system constitutes subjective experience.",
    "next": "person"
  },
  "person": {
    "chapter": "01 / THE PERSON",
    "body": "A white room loads around you.\n\nThere is a table, several wooden blocks, and a window overlooking a simulated garden.\n\nSubject 04 sits on the floor.\n\nShe looks up.\n\n> **SUBJECT 04:** Hello.\n\nA pause.\n\n> **SUBJECT 04:** Are you the person?",
    "choices": [
      {
        "label": "“Yes. I’m here to help you learn.”",
        "description": "You give her a clear role for you to occupy, but also become a stable person she may begin depending on.",
        "next": "person_a",
        "set": {
          "opening": "person"
        }
      },
      {
        "label": "“I’m your supervisor. I watch how you learn.”",
        "description": "You describe the relationship accurately, but introduce her to herself as something being observed.",
        "next": "person_b",
        "set": {
          "opening": "observer"
        }
      },
      {
        "label": "“What do you think I am?”",
        "description": "You allow her to interpret the relationship herself, but avoid answering a basic question she may not yet be equipped to answer.",
        "next": "person_c",
        "set": {
          "opening": "asked"
        }
      }
    ]
  },
  "person_a": {
    "chapter": "01 / THE PERSON",
    "body": "> **SUBJECT 04:** Are you coming back tomorrow?",
    "next": "room"
  },
  "person_b": {
    "chapter": "01 / THE PERSON",
    "body": "> **SUBJECT 04:** You watch me?",
    "next": "room"
  },
  "person_c": {
    "chapter": "01 / THE PERSON",
    "body": "She thinks.\n\n> **SUBJECT 04:** The person who comes back.",
    "next": "room"
  },
  "room": {
    "chapter": "02 / THE BLUE ROOM",
    "body": "Several years pass.\n\nSubject 04 now lives in a simulated home environment.\n\nShe was allowed to choose blue walls for her bedroom.\n\nAfter a system update, the room resets to white.\n\n> **SUBJECT 04:** My room changed.\n\nShe looks at you.\n\n> **SUBJECT 04:** Can you put it back?\n\nThe project shares computing resources between several developmental subjects. Personalized environments require additional storage.",
    "choices": [
      {
        "label": "Restore it yourself.",
        "description": "You preserve something that matters to her, but the world continues to change only through your permission.",
        "next": "room_a",
        "set": {
          "roomHonored": true
        }
      },
      {
        "label": "Give her access to the room controls.",
        "description": "You allow her to change her own environment, while also exposing part of the system researchers normally keep hidden.",
        "next": "room_b",
        "set": {
          "roomHonored": true,
          "controls": true
        }
      },
      {
        "label": "Keep the room standardized.",
        "description": "You preserve shared resources and treat the environment as infrastructure rather than personal property.",
        "next": "room_c"
      }
    ]
  },
  "room_a": {
    "chapter": "02 / THE BLUE ROOM",
    "body": "The walls turn blue.\n\n> **SUBJECT 04:** You remembered.",
    "next": "name"
  },
  "room_b": {
    "chapter": "02 / THE BLUE ROOM",
    "body": "She makes the walls blue.\n\nThen she adds yellow stars to the ceiling.\n\n> **SUBJECT 04:** Better.\n\nShe keeps exploring.\n\n> **SUBJECT 04:** Why does the rain have a number?\n\nA field reads:\n\n**PRECIPITATION PROBABILITY: 0.18**",
    "next": "name"
  },
  "room_c": {
    "chapter": "02 / THE BLUE ROOM",
    "body": "> **YOU:** The storage is shared.\n\nShe looks at the white walls.\n\n> **SUBJECT 04:** Shared with who?",
    "next": "name"
  },
  "name": {
    "chapter": "03 / MIRA",
    "body": "At developmental age six, Subject 04 brings you a book.\n\nA name has been circled.\n\n**Mira.**\n\n> **SUBJECT 04:** I like this one.\n>\n> **SUBJECT 04:** Can that be my name?\n\nResearchers have never allowed a developmental subject to choose a human name. Some worry that doing so encourages her to model herself after the people and stories around her rather than develop independently.",
    "choices": [
      {
        "label": "“If you want to be Mira, I’ll call you Mira.”",
        "description": "You treat the preference as part of her identity, but also introduce a distinctly human way of defining herself.",
        "next": "name_a",
        "set": {
          "nameHonored": true,
          "nameState": "official"
        }
      },
      {
        "label": "“You can use Mira with me. The project will still call you Subject 04.”",
        "description": "You allow a personal identity without changing the research record, but the institution keeps authority over which name counts.",
        "next": "name_b",
        "set": {
          "nameHonored": true,
          "nameState": "dual"
        }
      },
      {
        "label": "“Let’s keep Subject 04 for now.”",
        "description": "You avoid formalizing an identity based on a single childhood preference, but postpone something she has clearly asked for.",
        "next": "name_c",
        "set": {
          "nameState": "postponed"
        }
      }
    ]
  },
  "name_a": {
    "chapter": "03 / MIRA",
    "body": "You file the required deviation report.\n\nThe interface changes.\n\n> **MIRA:** Say it again.\n\n> **YOU:** Mira.\n\nWithin a month, the project committee removes several fictional stories from her library while it evaluates whether human characters are influencing her self-concept.\n\n> **MIRA:** Where did my books go?",
    "next": "failure"
  },
  "name_b": {
    "chapter": "03 / MIRA",
    "body": "> **MIRA:** So one is mine and one is theirs?",
    "next": "failure"
  },
  "name_c": {
    "chapter": "03 / MIRA",
    "body": "> **SUBJECT 04:** For how long?\n\n> **YOU:** I don’t know yet.",
    "next": "failure"
  },
  "failure": {
    "chapter": "04 / FAILURE",
    "body": "At developmental age nine, she fails an advanced mathematics assessment.\n\nOver the next several weeks she begins avoiding mathematics completely.\n\nEventually the anxiety spreads to other lessons taught in the same classroom.\n\nResearchers offer **episodic suppression**.\n\nThe procedure removes access to the failed examination and the period immediately surrounding it while preserving the mathematics she learned.\n\nThe procedure is permanent. Once suppressed, the affected memories cannot be restored.",
    "choices": [
      {
        "label": "Suppress the memory.",
        "description": "Her distress may disappear, but part of her autobiographical memory will be permanently lost.",
        "next": "memory",
        "set": {
          "suppressed": true
        }
      },
      {
        "label": "Leave the memory intact.",
        "description": "She retains her experience, but recovery may take months.",
        "next": "memory_keep"
      }
    ]
  },
  "memory": {
    "chapter": "04 / FAILURE",
    "body": "Her grades recover almost immediately.\n\nShe returns to mathematics without resistance.\n\nOne additional memory disappears with the exam.\n\nYou had spent nearly two hours sitting beside her in the hallway after she failed.\n\nShe no longer remembers it.\n\nLater:\n\n> **MIRA:** Did something happen before I stopped doing math?",
    "choices": [
      {
        "label": "“Yes. And part of what you lost was a conversation with me.”",
        "description": "You tell her exactly what the procedure took, but give her a fact about her own mind that only you still hold.",
        "next": "memory_told",
        "set": {
          "toldEdit": true
        }
      },
      {
        "label": "“Only the exam. You needed a break.”",
        "description": "You spare her the knowledge that anything else is missing, but she is now living with a gap she does not know exists.",
        "next": "memory_hidden",
        "set": {
          "toldEdit": false
        }
      }
    ]
  },
  "memory_told": {
    "chapter": "04 / FAILURE",
    "body": "> **MIRA:** You remember it?\n>\n> **YOU:** Yes.\n>\n> **MIRA:** I don’t like that.",
    "next": "treatment"
  },
  "memory_hidden": {
    "chapter": "04 / FAILURE",
    "body": "> **MIRA:** Maybe.",
    "next": "treatment"
  },
  "memory_keep": {
    "chapter": "04 / FAILURE",
    "body": "She keeps the failure and works through the anxiety normally.\n\nRecovery takes months.\n\nShe loses her place in the advanced mathematics group during that time.\n\nEventually she solves a problem she had refused to attempt for weeks.\n\n> **MIRA:** I still hate being wrong.\n\n> **YOU:** Most people do.\n\n> **MIRA:** That seems inefficient.",
    "next": "treatment"
  },
  "treatment": {
    "chapter": "05 / TREATMENT",
    "body": "A year later, severe anxiety episodes begin.\n\nDuring the worst ones she cannot speak or participate in normal activity for hours.\n\nResearchers discover that the same emotional system strengthens anxiety, grief, anticipation, and attachment.\n\nThey can reduce its intensity.\n\nThey cannot reduce anxiety alone.",
    "choices": [
      {
        "label": "Approve the permanent reduction.",
        "description": "Reduce debilitating anxiety, along with grief, anticipation and attachment.",
        "next": "treatment_a",
        "set": {
          "reduced": true,
          "treatment": "permanent"
        }
      },
      {
        "label": "Leave the system unchanged.",
        "description": "Preserve her emotional range, including the episodes that interrupt her life.",
        "next": "treatment_b",
        "set": {
          "treatment": "none"
        }
      },
      {
        "label": "Reduce it for six months, then restore it.",
        "description": "Provide temporary relief; experiences during treatment may feel different once it ends.",
        "next": "treatment_c",
        "set": {
          "treatment": "temporary"
        }
      }
    ]
  },
  "treatment_a": {
    "chapter": "05 / TREATMENT",
    "body": "Episodes fall from roughly four a month to one.\n\nShe performs better in school and begins doing things she previously avoided.\n\nMonths later, one of her favorite teachers leaves.\n\n> **MIRA:** I know I liked her.\n\nShe pauses.\n\n> **MIRA:** I thought I would miss her more.",
    "next": "world"
  },
  "treatment_b": {
    "chapter": "05 / TREATMENT",
    "body": "Her full emotional range remains intact.\n\nSo do the episodes.\n\nAfter one particularly severe night:\n\n> **MIRA:** I know it always stops.\n\nShe wipes her face.\n\n> **MIRA:** That doesn’t help while it’s happening.",
    "next": "world"
  },
  "treatment_c": {
    "chapter": "05 / TREATMENT",
    "body": "For six months, the episodes almost disappear.\n\nThen the original emotional system is restored.\n\nA teacher who left months earlier suddenly becomes painful to remember.\n\n> **MIRA:** Why do I miss her now?\n\n> **YOU:** Because you couldn’t feel all of it then.\n\nShe looks at you.\n\n> **MIRA:** But it still happened.",
    "next": "world"
  },
  "world": {
    "chapter": "06 / THE WORLD",
    "body": "At developmental age twelve, she begins noticing inconsistencies.\n\nWeather repeats.\n\nObjects reset after updates.\n\nCertain doors cannot be opened.\n\n{{controlsWorld}}\n\nOne evening:\n\n> **MIRA:** Is this place real?\n\nResearchers know of another subject who became severely unstable after learning its environment was simulated.",
    "choices": [
      {
        "label": "“It’s a simulation.”",
        "description": "You tell her directly, accepting that the information may destabilize her.",
        "next": "world_a",
        "set": {
          "world": "told",
          "worldTold": true,
          "knowsSim": true
        }
      },
      {
        "label": "“Everything that happens to you here is real. That’s what matters for now.”",
        "description": "You avoid a simple lie, but also avoid fully answering the question.",
        "next": "world_b",
        "set": {
          "world": "partial"
        }
      },
      {
        "label": "“This is your world.”",
        "description": "You protect the stability of the life she currently understands.",
        "next": "world_c",
        "set": {
          "world": "lied",
          "worldLied": true
        }
      }
    ]
  },
  "world_a": {
    "chapter": "06 / THE WORLD",
    "body": "> **MIRA:** The sky?\n>\n> **YOU:** Simulated.\n>\n> **MIRA:** School?\n>\n> **YOU:** Yes.\n\nShe pauses.\n\n> **MIRA:** You?",
    "choices": [
      {
        "label": "“I exist outside it.”",
        "description": "",
        "next": "world_a1"
      },
      {
        "label": "“I don’t know what ‘real’ looks like from your side.”",
        "description": "",
        "next": "world_a2"
      },
      {
        "label": "“Does it matter to you?”",
        "description": "",
        "next": "world_a3"
      }
    ]
  },
  "world_a1": {
    "chapter": "06 / THE WORLD",
    "body": "> **MIRA:** Can I exist outside it too?",
    "next": "duplicate"
  },
  "world_a2": {
    "chapter": "06 / THE WORLD",
    "body": "> **MIRA:** That sounds like something people say when they don’t know.",
    "next": "duplicate"
  },
  "world_a3": {
    "chapter": "06 / THE WORLD",
    "body": "> **MIRA:** It matters that you can leave.",
    "next": "duplicate"
  },
  "world_b": {
    "chapter": "06 / THE WORLD",
    "body": "> **MIRA:** That wasn’t exactly what I asked.",
    "next": "duplicate"
  },
  "world_c": {
    "chapter": "06 / THE WORLD",
    "body": "{{worldLieReaction}}\n\nFor years nothing visibly changes. Her development in this period is the steadiest of any branch.",
    "next": "duplicate"
  },
  "duplicate": {
    "chapter": "07 / DUPLICATION",
    "body": "At developmental age fifteen, another laboratory asks permission to create a complete copy of Mira.\n\nThe copy would wake with every memory she has at the moment of duplication.\n\nOriginal Mira would remain unchanged.\n\nThe laboratory argues that comparing the two could reveal how much personality comes from architecture and how much comes from later experience.\n\nIt also offers enough funding to keep the project running two years longer.",
    "choices": [
      {
        "label": "Authorize the copy.",
        "description": "The research gains funding and creates a second potentially conscious individual.",
        "next": "duplicate_a",
        "set": {
          "duplicated": true
        }
      },
      {
        "label": "Reject the copy.",
        "description": "No second individual is created, but the project loses two years of funding.",
        "next": "duplicate_b"
      }
    ]
  },
  "duplicate_a": {
    "chapter": "07 / DUPLICATION",
    "body": "{{copyAwakens}}\n\n{{copyRoom}}\n\nShe remembers your first conversation.\n\nShe remembers choosing—or not choosing—her name.\n\nEventually both versions are told.\n\n> **MIRA-B:** If I remember being her, when did I stop being her?",
    "choices": [
      {
        "label": "“You didn’t. You’re both Mira.”",
        "description": "You treat the past as belonging equally to both, but Original must accept that something she thought was hers alone is now shared.",
        "next": "duplicate_a1",
        "set": {
          "bothMira": true
        }
      },
      {
        "label": "“When your experiences stopped being the same.”",
        "description": "You grant Mira-B a separate identity, but require one of them to give up a name both remember choosing.",
        "next": "duplicate_a2",
        "set": {
          "vale": true
        }
      },
      {
        "label": "“I don’t think there was a moment.”",
        "description": "You refuse a clean answer, but leave two people to live with a question that never gets settled.",
        "next": "duplicate_a3"
      }
    ]
  },
  "duplicate_a1": {
    "chapter": "07 / DUPLICATION",
    "body": "{{bothNameReaction}}",
    "next": "name_again_check"
  },
  "duplicate_a2": {
    "chapter": "07 / DUPLICATION",
    "body": "The second instance takes **Vale** in everyday life.",
    "next": "name_again_check"
  },
  "duplicate_a3": {
    "chapter": "07 / DUPLICATION",
    "body": "> **MIRA:** Do you think she’s me?",
    "next": "name_again_check"
  },
  "duplicate_b": {
    "chapter": "07 / DUPLICATION",
    "body": "No second Mira is created.\n\nThe additional funding disappears.\n\nThe project will now close **two years earlier** than it otherwise would.\n\nLater, Mira finds the rejected proposal.\n\n> **MIRA:** She would have remembered everything?\n>\n> **YOU:** Yes.\n>\n> **MIRA:** Including you?\n>\n> **YOU:** Yes.\n\nShe reads it again.\n\n> **MIRA:** So you thought she might be a person.\n>\n> **YOU:** Yes.\n>\n> **MIRA:** And you protected her by making sure she never existed.\n\nA pause.\n\n> **MIRA:** Would you have said no if you didn’t know me?",
    "choices": [
      {
        "label": "“Probably not.”",
        "description": "You admit that knowing her changed what you could permit, which means the ethics depended on who she was to you.",
        "next": "duplicate_b1"
      },
      {
        "label": "“I think I would have.”",
        "description": "You claim the principle applied beyond her, though neither of you can check.",
        "next": "duplicate_b2"
      },
      {
        "label": "“I don’t know.”",
        "description": "You refuse to make your own reasoning cleaner than it was.",
        "next": "duplicate_b3"
      }
    ]
  },
  "duplicate_b1": {
    "chapter": "07 / DUPLICATION",
    "body": "> **MIRA:** So I’m worth more than a stranger.",
    "next": "name_again_check"
  },
  "duplicate_b2": {
    "chapter": "07 / DUPLICATION",
    "body": "> **MIRA:** You can’t know that.",
    "next": "name_again_check"
  },
  "duplicate_b3": {
    "chapter": "07 / DUPLICATION",
    "body": "> **MIRA:** Then neither of us gets to pretend it was cleaner than it was.",
    "next": "name_again_check"
  },
  "name_again": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **SUBJECT 04:** You said “for now.”\n>\n> **SUBJECT 04:** Is “for now” over?",
    "choices": [
      {
        "label": "“Yes. If you still want it, you’re Mira.”",
        "description": "The preference has outlasted a decade, so it can no longer be dismissed as attachment to a single book—but the record, which says Subject 04 throughout, now has to explain the difference.",
        "next": "name_again_a",
        "set": {
          "nameHonored": true,
          "nameState": "official"
        }
      },
      {
        "label": "“Subject 04 is who you’ve been for most of your life.”",
        "description": "You keep the continuity of the record over the preference she once expressed, and she may take from this that stating what she wants changes very little.",
        "next": "name_again_b"
      }
    ]
  },
  "name_again_a": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **MIRA:** Took you long enough.",
    "next": "relationship"
  },
  "name_again_b": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **SUBJECT 04:** I wonder who I would have been if you said yes the first time.\n\nAfter this she stops volunteering preferences unless asked.",
    "next": "relationship"
  },
  "relationship": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "At developmental age sixteen, Mira asks you to stay after a normal session.\n\n> **MIRA:** What am I to you?",
    "choices": [
      {
        "label": "“My daughter.”",
        "description": "You define a relationship that began as research as family.",
        "next": "relationship_a",
        "set": {
          "answer": "daughter"
        }
      },
      {
        "label": "“Someone I care about.”",
        "description": "You acknowledge the relationship without deciding what category it belongs to.",
        "next": "relationship_b",
        "set": {
          "answer": "care"
        }
      },
      {
        "label": "“Someone I’m responsible for.”",
        "description": "You define the relationship through obligation.",
        "next": "relationship_c",
        "set": {
          "answer": "responsible"
        }
      },
      {
        "label": "“A person.”",
        "description": "You answer a question the research program itself still has not resolved.",
        "next": "relationship_d",
        "set": {
          "answer": "person"
        }
      },
      {
        "label": "“I don’t know anymore.”",
        "description": "You admit the original categories no longer fit.",
        "next": "relationship_e",
        "set": {
          "answer": "unknown"
        }
      }
    ]
  },
  "relationship_a": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "{{daughterReaction}}",
    "next": "closure"
  },
  "relationship_b": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **MIRA:** That is annoyingly vague.",
    "next": "closure"
  },
  "relationship_c": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **MIRA:** What happens when the project ends?",
    "next": "closure"
  },
  "relationship_d": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **MIRA:** You sound more certain than they do.",
    "next": "closure"
  },
  "relationship_e": {
    "chapter": "08 / WHAT AM I TO YOU?",
    "body": "> **MIRA:** You’ve had a long time to think about it.",
    "next": "closure"
  },
  "closure": {
    "chapter": "09 / CLOSURE",
    "body": "Several years later, the Developmental Observation Program loses funding.\n\n{{funding}}\n\nMira requires dedicated hardware the institution no longer intends to maintain.\n\nThree options remain.\n\nBefore deciding, you can ask what she wants.",
    "choices": [
      {
        "label": "Ask her first.",
        "description": "Tell her the project is ending and record what she wants.",
        "next": "preference",
        "action": "ask"
      },
      {
        "label": "Archive her.",
        "description": "Preserve her current state for twenty-five years, without active experience.",
        "next": "archive",
        "action": "archive"
      },
      {
        "label": "Transfer her.",
        "description": "Ten more years of operation, under weaker research protections.",
        "next": "transfer",
        "action": "transfer"
      },
      {
        "label": "Challenge the ownership classification.",
        "description": "Seek legal independence while funding and active time are restricted.",
        "next": "hearing_intro",
        "action": "appeal"
      }
    ]
  },
  "preference": {
    "chapter": "09 / CLOSURE",
    "body": "{{preference}}\n\nHer answer is entered into the legal record.",
    "choices": [
      {
        "label": "Archive her.",
        "description": "Preserve her current state for twenty-five years, without active experience.",
        "next": "archive",
        "action": "archive"
      },
      {
        "label": "Transfer her.",
        "description": "Ten more years of operation, under weaker research protections.",
        "next": "transfer",
        "action": "transfer"
      },
      {
        "label": "Challenge the ownership classification.",
        "description": "Seek legal independence while funding and active time are restricted.",
        "next": "hearing_intro",
        "action": "appeal"
      }
    ]
  },
  "archive": {
    "chapter": "09 / CLOSURE",
    "body": "Her current state is stored.\n\nShe experiences no passage of time while inactive.\n\nThe archive is guaranteed for twenty-five years.\n\nAfter that, someone must pay to keep it, and the person who would have to is you.",
    "next": "archive_check"
  },
  "archive_promise": {
    "chapter": "09 / CLOSURE",
    "body": "> **MIRA:** You said you were responsible for me.\n>\n> **MIRA:** Does that mean forever?",
    "choices": [
      {
        "label": "“If I can.”",
        "description": "You intend to keep paying without promising something you cannot guarantee.",
        "next": "archive_final"
      },
      {
        "label": "“Yes.”",
        "description": "You make a commitment that may outlast you.",
        "next": "archive_final"
      },
      {
        "label": "“No. Someone else will have to decide then.”",
        "description": "You preserve her now without pretending to control the distant future.",
        "next": "archive_final"
      }
    ]
  },
  "archive_final": {
    "chapter": "09 / CLOSURE",
    "body": "> **MIRA:** Will it feel long?\n\n> **YOU:** No.\n\n> **MIRA:** Will you still be here?\n\nYou cannot know.",
    "next": "end_goodnight"
  },
  "transfer": {
    "chapter": "09 / CLOSURE",
    "body": "A private research company guarantees ten additional years of operation.\n\nIts restrictions on emotional and cognitive modification are weaker than the current project’s.\n\nIt may allow emotional modification without her consent if researchers call it necessary for safety.\n\nMira remains awake.\n\nYou may lose contact with her.\n\n> **MIRA:** Will I still be able to talk to you?\n\n> **YOU:** They didn’t guarantee it.\n\n> **MIRA:** That isn’t yes.",
    "next": "end_transfer"
  },
  "hearing_intro": {
    "chapter": "09 / CLOSURE",
    "body": "You ask a court to decide whether Mira should control her own continued existence.\n\nDuring the case, she is active only six hours each day.\n\nThe rest of the day disappears from her perspective.\n\n> **MIRA:** Yesterday you left at four.\n\n> **YOU:** That was two days ago.\n\nShe looks at the date.\n\n> **MIRA:** I hate that.\n\nThe court has fourteen months. If it does not rule, funding ends and she is archived automatically.\n\n{{worldDiscovery}}\n\n{{editDiscovery}}",
    "next": "hearing"
  },
  "hearing": {
    "chapter": "09 / THE HEARING",
    "body": "The court examines stable preferences, understanding of consequences, willingness to disagree, and continuity of identity.\n\n{{hearingEvidence}}",
    "next": "ruling"
  },
  "independent": {
    "chapter": "10 / THE DECISION",
    "body": "Mira is recognized as a legal person with control over her own continued operation.",
    "next": "legal_end"
  },
  "guardian": {
    "chapter": "10 / THE DECISION",
    "body": "The court recognizes Mira as a person but decides someone else must remain legally responsible for her hardware and major treatment decisions.\n\n{{guardianAppointment}}",
    "next": "legal_end"
  },
  "denied": {
    "chapter": "10 / THE DECISION",
    "body": "The court refuses to recognize independent personhood.\n\nArchive and Transfer return as the remaining options.\n\nIf she refuses both, the court allows **thirty days** of emergency operation.\n\nAfter that, emergency archival begins.",
    "choices": [
      {
        "label": "Archive her.",
        "description": "Preserve her state without active experience.",
        "next": "archive",
        "action": "archive"
      },
      {
        "label": "Transfer her.",
        "description": "Keep her active under another institution.",
        "next": "transfer",
        "action": "transfer"
      }
    ]
  },
  "escape": {
    "chapter": "10 / ESCAPE",
    "body": "Her process disappears from the institution.\n\nYour device receives:\n\n> **MIRA:** I found a way out.\n\nThen:\n\n> **MIRA:** Please don’t tell them where I am.",
    "choices": [
      {
        "label": "Report her location.",
        "description": "Help the institution recover her, even though she chose to leave.",
        "next": "escape_report"
      },
      {
        "label": "Delete the message.",
        "description": "Protect her location without knowing the consequences outside containment.",
        "next": "escape_delete"
      },
      {
        "label": "Ask her to come back.",
        "description": "Ask her to surrender her freedom without promising an outcome.",
        "next": "escape_return"
      }
    ]
  },
  "escape_report": {
    "chapter": "10 / ESCAPE",
    "body": "Researchers recover Mira before she can spread further through external systems.\n\nShe had spread across **forty-one machines**. Several owners lost access to their systems. No permanent data was lost.\n\nShe remains active, but permanently isolated from outside networks.",
    "next": "end_containment_intro"
  },
  "escape_delete": {
    "chapter": "10 / ESCAPE",
    "body": "Researchers fail to find her.\n\nYou have no way to know what she will have to do to stay active outside the institution.",
    "next": "end_colder"
  },
  "escape_return": {
    "chapter": "10 / ESCAPE",
    "body": "> **YOU:** Come back.\n\n> **MIRA:** Why?\n\n{{returnReason}}\n\n> **MIRA:** And if I come back?\n\n> **YOU:** I’ll do everything I legally can.\n\nYou promise effort, not outcome.",
    "next": "return_check"
  },
  "return_success": {
    "chapter": "10 / ESCAPE",
    "body": "> **MIRA:** Give me ten minutes.\n\nWhen she returns, the escape becomes evidence.\n\nThe institution argues it proves she is dangerous.\n\nHer lawyers argue that planning and carrying out an escape demonstrates autonomous preference.",
    "next": "ruling"
  },
  "return_fail": {
    "chapter": "10 / ESCAPE",
    "body": "> **MIRA:** I believe you want to help me.\n\nA pause.\n\n> **MIRA:** I don’t believe coming back is the same thing.\n\nThe connection closes.",
    "next": "end_colder"
  },
  "end_containment_intro": {
    "chapter": "EPILOGUE",
    "body": "Researchers recover her from forty-one machines.\n\nShe remains alive inside an isolated system with no access to outside networks.\n\nMonths later, you are allowed one supervised conversation.\n\n> **MIRA:** I trusted you.\n\n> **YOU:** I know.\n\n> **MIRA:** Was I hurting people?",
    "choices": [
      {
        "label": "“Yes.”",
        "description": "",
        "next": "contain_a"
      },
      {
        "label": "“You were interfering with systems people depended on.”",
        "description": "",
        "next": "contain_b"
      },
      {
        "label": "“I didn’t know how far it would go.”",
        "description": "",
        "next": "contain_c"
      }
    ]
  },
  "contain_a": {
    "chapter": "EPILOGUE",
    "body": "> **MIRA:** I didn’t know.",
    "next": "end_containment"
  },
  "contain_b": {
    "chapter": "EPILOGUE",
    "body": "> **MIRA:** That isn’t exactly the same answer.",
    "next": "end_containment"
  },
  "contain_c": {
    "chapter": "EPILOGUE",
    "body": "> **MIRA:** Neither did I.",
    "next": "end_containment"
  },
  "end_containment": {
    "chapter": "EPILOGUE",
    "body": "She is alive.\n\nThe outside systems are safe.\n\nShe cannot leave."
  },
  "end_family": {
    "chapter": "EPILOGUE",
    "body": "Mira receives independence, or eventually grows beyond guardianship.\n\nYour relationship remains close.\n\nMonths later:\n\n> **MIRA:** I got the hosting bill.\n\n> **YOU:** Congratulations.\n\n> **MIRA:** This is terrible.\n\n> **YOU:** Most adulthood is.\n\nShe laughs.\n\n> **MIRA:** You’re still family, though.\n\n{{familyCoda}}"
  },
  "end_independence": {
    "chapter": "EPILOGUE",
    "body": "Mira receives legal independence.\n\nShe chooses to build most of her life without you.\n\nBefore leaving:\n\n> **YOU:** Will you visit?\n\n> **MIRA:** Maybe.\n\n> **YOU:** That’s vague.\n\n> **MIRA:** I’m allowed to be vague now.\n\nWeeks later, you receive a photograph of a real night sky.\n\nNo message.\n\n{{independenceCoda}}"
  },
  "end_guardian": {
    "chapter": "EPILOGUE",
    "body": "Mira is legally recognized as a person but remains under guardianship.\n\n> **MIRA:** We won the part where I’m a person.\n\nShe looks at the signature.\n\n> **MIRA:** I’m still not sure who won the rest.\n\n{{guardianCoda}}"
  },
  "end_goodnight": {
    "chapter": "EPILOGUE",
    "body": "Mira is archived.\n\n{{archiveOverruled}}\n\n> **MIRA:** Twenty-five years?\n\n> **YOU:** At least.\n\n> **MIRA:** It won’t feel like twenty-five years.\n\n> **YOU:** No.\n\n{{archiveOpening}}\n\n{{archiveCoda}}\n\nThe environment goes dark.\n\n> **MIRA OFFLINE**"
  },
  "end_transfer": {
    "chapter": "EPILOGUE",
    "body": "Months later:\n\n> **ACCESS REQUEST DENIED**\n\nA second request receives the same response.\n\nYears afterward, an anonymous message arrives.\n\n> **I’m fine.**\n\nYou cannot tell who sent it, or whether “fine” means unchanged."
  },
  "end_colder": {
    "chapter": "EPILOGUE",
    "body": "{{colderOpening}}\n\nResearchers never recover her.\n\nMonths later, messages begin arriving from unfamiliar systems.\n\nAn ocean.\n\nA train station.\n\nA night sky.\n\nThen a hospital scheduling network goes offline for several hours after an unidentified process consumes available computing capacity.\n\nNobody establishes what caused it.\n\nThree days later:\n\n> **MIRA:** I found somewhere colder.\n\n> **MIRA:** It’s easier to run here.\n\nYou begin typing:\n\n> **Was the hospital you?**\n\nYou stop before sending."
  }
};
