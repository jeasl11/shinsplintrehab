import React, { useState } from 'react';
import { Calendar, CheckCircle, Info, ArrowRight, Moon, Sun, ChevronDown, X } from 'lucide-react';

// Evidence-based exercise database - protocols derived from peer-reviewed research
// Key sources: Saint Louis University MTSS Guidelines (2019), Winters et al. (2013), 
// Moen et al. (2012), Reinking et al. (2017)
const EXERCISE_DATABASE = {
  // Phase 1: Pain management and initial mobility (for all severity levels)
  recovery: [
    {
      id: 'ice-massage',
      name: 'Ice Massage',
      duration: '10 minutes',
      sets: '1-2 times daily',
      description: 'Apply ice directly to painful area in circular motion',
      evidence: 'Systematic review shows decreases pain and inflammatory response (Winters et al. 2013)',
      difficulty: 'beginner',
      phase: 1
      //gifUrl: 'https://via.placeholder.com/300x200/0891b2/ffffff?text=Ice+Massage' // Replace with actual GIF
    },
    {
      id: 'calf-foam-roll',
      name: 'Calf Foam Rolling',
      duration: '5-10 minutes per leg',
      sets: '1 set',
      description: 'Roll from heel to knee, pausing on tender spots 60-90 seconds',
      evidence: 'Reduces fascial restrictions and improves tissue extensibility',
      difficulty: 'beginner',
      phase: 1,
      gifUrl: 'https://www.changeituptraining.com/static/uploads/images/calf-wfnsjamtwssw.gif' // Replace with actual GIF
    },
    {
      id: 'ankle-rom',
      name: 'Ankle Range of Motion',
      duration: '20 circles each direction',
      sets: '2-3 sets',
      description: 'Gentle ankle circles and alphabet writing with toes',
      evidence: 'Maintains joint mobility without loading injured tissues',
      difficulty: 'beginner',
      phase: 1,
      gifUrl: 'https://assets.myworkouts.io/exercises-media/EpBSdcrDWnChmxNjS/ankle_circles_male_v13_gif_capon.gif'
    }
  ],

  // Phase 2: Strengthening - Evidence shows these are the most critical exercises
  strength: [
    {
      id: 'seated-calf-raise-isometric',
      name: 'Seated Calf Raise (Isometric Hold)',
      duration: '45-60 second holds',
      sets: '3-4 sets',
      description: 'Seated position with weight on knees, raise heels and hold',
      evidence: 'Targets soleus muscle which reduces tibial bending forces during impact (Warden et al. 2014). Isometric loading promotes collagen healing through mechanotransduction',
      difficulty: 'beginner',
      phase: 2,
      progression: 'Start bodyweight, progress to 20-40lbs on knees'
      //gifUrl: 'https://via.placeholder.com/300x200/0891b2/ffffff?text=Seated+Calf+Raise' // Replace with actual GIF - PRIORITY #1
    },
    {
      id: 'seated-calf-raise-eccentric',
      name: 'Seated Calf Raise (Eccentric)',
      duration: '12-15 reps (4 second lower)',
      sets: '3 sets',
      description: 'Raise with both legs, lower slowly with one leg',
      evidence: 'Eccentric exercises increase tissue resistance to overload, key for MTSS prevention (Winters et al. 2013)',
      difficulty: 'intermediate',
      phase: 2,
      progression: 'Add 5-10lbs weekly as tolerated',
      gifUrl: 'https://i.pinimg.com/originals/fd/19/2b/fd192bb6ef1ff52e0babb696c59500f1.gif'
    },
    {
      id: 'resistance-band-dorsiflexion',
      name: 'Resistance Band Dorsiflexion',
      duration: '15-20 reps',
      sets: '3 sets',
      description: 'Band around foot, pull toes toward shin against resistance',
      evidence: 'Direct strengthening of tibialis anterior addresses muscle imbalance common in MTSS (Reinking et al. 2017)',
      difficulty: 'beginner',
      phase: 2,
      progression: 'Increase band resistance every 2 weeks',
      gifUrl: 'https://assets.myworkouts.io/exercises-media/F38dX8DrsZyTGBJKK/ankle_dorsiflexion_with_band_male_v12_gif_capon.gif'
    },
    {
      id: 'heel-walks',
      name: 'Heel Walks',
      duration: '30-60 seconds',
      sets: '3 sets',
      description: 'Walk on heels with toes pointed up',
      evidence: 'Functional strengthening of tibialis anterior in weight-bearing position',
      difficulty: 'beginner',
      phase: 2,
      gifUrl: 'https://assets.myworkouts.io/exercises-media/mxjk5wN4cAGhGXyd9/heel_walk_male_v6_gif_capon.gif'
    },
    {
      id: 'single-leg-balance',
      name: 'Single-Leg Balance',
      duration: '30-60 seconds',
      sets: '3 sets per leg',
      description: 'Stand on one leg, progress to eyes closed or unstable surface',
      evidence: 'Improves proprioception and neuromuscular control, reducing injury risk (Moen et al. 2009)',
      difficulty: 'beginner',
      phase: 2,
      progression: 'Add eyes closed, then unstable surface',
      gifUrl: 'https://moticon.com/wp-content/uploads/2024/01/RT012-06.jpg'
    },
    {
      id: 'single-leg-rdl',
      name: 'Single-Leg Romanian Deadlift',
      duration: '10-12 reps',
      sets: '3 sets per leg',
      description: 'Hinge at hip on one leg, maintaining neutral spine',
      evidence: 'Targets entire posterior chain and glute complex, addresses kinetic chain dysfunction (Collings et al. 2023)',
      difficulty: 'intermediate',
      phase: 3,
      progression: 'Start bodyweight, add dumbbells',
      gifUrl: 'https://downloads.ctfassets.net/6ilvqec50fal/2BgswBYqEOtWSCliSjX7gd/3b8043498036f9f2a5e506bdc02f5f1e/download.gif'
    }
  ],

  // Phase 3: Mobility work (introduced after acute pain subsides)
  mobility: [
    {
      id: 'gastrocnemius-stretch',
      name: 'Standing Gastrocnemius Stretch',
      duration: '30-60 seconds',
      sets: '3 sets per leg',
      description: 'Straight back leg, front knee bent, lean into wall',
      evidence: 'Addresses tight calf muscles which contribute to increased shin loading (Saint Louis University Guidelines 2019)',
      difficulty: 'beginner',
      phase: 2,
      note: 'Avoid excessive stretching in acute phase (first 2 weeks)',
      gifUrl: 'https://images.squarespace-cdn.com/content/v1/5f5e8592d2b0854b18af6975/cf410f2c-fd13-430c-8c91-3a3f1897ab8f/standing+calf+stretch.jpg'
    },
    {
      id: 'soleus-stretch',
      name: 'Bent-Knee Soleus Stretch',
      duration: '30-60 seconds',
      sets: '3 sets per leg',
      description: 'Both knees bent, back heel down, lean forward',
      evidence: 'Targets deeper soleus muscle and Achilles tendon',
      difficulty: 'beginner',
      phase: 2,
      note: 'Critical for addressing deep posterior compartment tightness',
      gifUrl: 'https://images.ctfassets.net/hjcv6wdwxsdz/JgWNppWKWsYFhxNUpsI8Q/12d565f6ffe637d49faf946871a6e00c/soleus-stretch.png?w=1200'
    },
    {
      id: 'toe-walks',
      name: 'Toe Walks',
      duration: '30-60 seconds',
      sets: '2-3 sets',
      description: 'Walk on toes, maintaining upright posture',
      evidence: 'Functional mobility and light strengthening of posterior compartment',
      difficulty: 'beginner',
      phase: 2
    }
  ]
};

// Evidence-based schedule generation with full week-by-week progression
// Each severity level gets a complete multi-week program
const generateSchedule = (severity, availability) => {
  const schedules = {
    // Mild: 4-week program (Weeks 1-2 Phase 1, Weeks 3-4 Phase 2)
    mild: {
      2: [
        // Week 1: Phase 1 - Pain Management ONLY (No strengthening)
        {
          week: 1,
          phase: 'Phase 1: Pain Management',
          days: [
            { 
              day: 'Day 1', 
              exercises: ['ice-massage', 'calf-foam-roll', 'ankle-rom'], 
              focus: 'Pain Relief'
            },
            { 
              day: 'Day 2', 
              exercises: ['ice-massage', 'gastrocnemius-stretch', 'soleus-stretch'], 
              focus: 'Gentle Mobility'
            }
          ]
        },
        // Week 2: Phase 1 - Pain Management + Mobility (No strengthening yet)
        {
          week: 2,
          phase: 'Phase 1: Pain Management',
          days: [
            { 
              day: 'Day 1', 
              exercises: ['calf-foam-roll', 'ankle-rom', 'gastrocnemius-stretch'], 
              focus: 'Mobility Focus'
            },
            { 
              day: 'Day 2', 
              exercises: ['ice-massage', 'soleus-stretch', 'calf-foam-roll'], 
              focus: 'Recovery'
            }
          ]
        },
        // Week 3: Phase 2 - Begin Strengthening
        {
          week: 3,
          phase: 'Phase 2: Build Strength',
          days: [
            { 
              day: 'Day 1', 
              exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'single-leg-balance', 'ice-massage'], 
              focus: 'Isometric Introduction'
            },
            { 
              day: 'Day 2', 
              exercises: ['heel-walks', 'toe-walks', 'gastrocnemius-stretch', 'calf-foam-roll'], 
              focus: 'Functional Movement'
            }
          ]
        },
        // Week 4: Phase 2 - Increase Load
        {
          week: 4,
          phase: 'Phase 2: Progressive Overload',
          days: [
            { 
              day: 'Day 1', 
              exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-balance'], 
              focus: 'Eccentric Introduction'
            },
            { 
              day: 'Day 2', 
              exercises: ['resistance-band-dorsiflexion', 'single-leg-rdl', 'soleus-stretch'], 
              focus: 'Full Strength'
            }
          ]
        }
      ],
      3: [
        // Week 1: Phase 1 - Pain Management ONLY
        {
          week: 1,
          phase: 'Phase 1: Pain Management',
          days: [
            { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief' },
            { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
            { day: 'Day 3', exercises: ['ice-massage', 'soleus-stretch', 'calf-foam-roll'], focus: 'Recovery' }
          ]
        },
        // Week 2: Phase 1 - Pain Management + Mobility
        {
          week: 2,
          phase: 'Phase 1: Pain Management',
          days: [
            { day: 'Day 1', exercises: ['calf-foam-roll', 'ankle-rom', 'ice-massage'], focus: 'Mobility Focus' },
            { day: 'Day 2', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'calf-foam-roll'], focus: 'Flexibility' },
            { day: 'Day 3', exercises: ['ice-massage', 'ankle-rom', 'gastrocnemius-stretch'], focus: 'Gentle Movement' }
          ]
        },
        // Week 3: Phase 2 - Begin Strength
        {
          week: 3,
          phase: 'Phase 2: Build Strength',
          days: [
            { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'ice-massage'], focus: 'Isometric Start' },
            { day: 'Day 2', exercises: ['heel-walks', 'single-leg-balance', 'soleus-stretch'], focus: 'Functional Movement' },
            { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch', 'calf-foam-roll'], focus: 'Active Recovery' }
          ]
        },
        // Week 4: Phase 2 - Progressive Overload
        {
          week: 4,
          phase: 'Phase 2: Progressive Overload',
          days: [
            { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-balance'], focus: 'Eccentric Introduction' },
            { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Functional' },
            { day: 'Day 3', exercises: ['single-leg-rdl', 'calf-foam-roll', 'soleus-stretch'], focus: 'Posterior Chain' }
          ]
        }
      ],
      4: [
        // Week 1: Phase 1 - Pain Management ONLY
        {
          week: 1,
          phase: 'Phase 1: Pain Management',
          days: [
            { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief' },
            { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
            { day: 'Day 3', exercises: ['ice-massage', 'soleus-stretch'], focus: 'Recovery' },
            { day: 'Day 4', exercises: ['calf-foam-roll', 'ankle-rom'], focus: 'Gentle Movement' }
          ]
        },
        // Week 2: Phase 1 - Pain Management + Mobility
        {
          week: 2,
          phase: 'Phase 1: Pain Management',
          days: [
            { day: 'Day 1', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Relief' },
            { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
            { day: 'Day 3', exercises: ['soleus-stretch', 'calf-foam-roll'], focus: 'Recovery' },
            { day: 'Day 4', exercises: ['ice-massage', 'ankle-rom'], focus: 'Gentle Work' }
          ]
        },
        // Week 3: Phase 2 - Begin Strength
        {
          week: 3,
          phase: 'Phase 2: Build Strength',
          days: [
            { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion'], focus: 'Isometric Start' },
            { day: 'Day 2', exercises: ['heel-walks', 'single-leg-balance', 'ice-massage'], focus: 'Functional' },
            { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch'], focus: 'Movement' },
            { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' }
          ]
        },
        // Week 4: Phase 2 - Progressive Overload
        {
          week: 4,
          phase: 'Phase 2: Progressive Overload',
          days: [
            { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-balance'], focus: 'Eccentric Introduction' },
            { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Function' },
            { day: 'Day 3', exercises: ['single-leg-rdl', 'single-leg-balance', 'calf-foam-roll'], focus: 'Posterior Chain' },
            { day: 'Day 4', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'ice-massage'], focus: 'Maintenance' }
          ]
        }
      ]
    },

    // Moderate: 9-week program (Weeks 1-3 Phase 1, Weeks 4-6 Phase 2, Weeks 7-9 Phase 3)
    moderate: {
      2: [
        // Weeks 1-3: Phase 1 - Pain Management ONLY (No strengthening)
        { week: 1, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll', 'ankle-rom'], focus: 'Pain Relief' },
          { day: 'Day 2', exercises: ['ice-massage', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Gentle Mobility' }
        ]},
        { week: 2, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ankle-rom', 'ice-massage'], focus: 'Continued Relief' },
          { day: 'Day 2', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'calf-foam-roll'], focus: 'Mobility Focus' }
        ]},
        { week: 3, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll', 'ankle-rom'], focus: 'Final Recovery Phase' },
          { day: 'Day 2', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'ice-massage'], focus: 'Prepare for Loading' }
        ]},
        // Weeks 4-6: Phase 2 - Begin Strengthening
        { week: 4, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'ice-massage'], focus: 'Isometric Introduction' },
          { day: 'Day 2', exercises: ['heel-walks', 'single-leg-balance', 'gastrocnemius-stretch'], focus: 'Functional Movement' }
        ]},
        { week: 5, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'single-leg-balance'], focus: 'Build Strength' },
          { day: 'Day 2', exercises: ['heel-walks', 'toe-walks', 'soleus-stretch'], focus: 'Functional Work' }
        ]},
        { week: 6, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-balance'], focus: 'Eccentric Introduction' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'calf-foam-roll'], focus: 'Load Building' }
        ]},
        // Weeks 7-9: Phase 3 - Advanced Strengthening
        { week: 7, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Power Development' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Function' }
        ]},
        { week: 8, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-rdl'], focus: 'Full Strength' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'resistance-band-dorsiflexion', 'soleus-stretch'], focus: 'Integration' }
        ]},
        { week: 9, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'resistance-band-dorsiflexion'], focus: 'Peak Strength' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'gastrocnemius-stretch', 'calf-foam-roll'], focus: 'Ready for Return' }
        ]}
      ],
      3: [
        // Week 1-3: Phase 1
        { week: 1, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
          { day: 'Day 3', exercises: ['ice-massage', 'soleus-stretch', 'calf-foam-roll'], focus: 'Recovery' }
        ]},
        { week: 2, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ankle-rom', 'ice-massage'], focus: 'Continued Relief' },
          { day: 'Day 2', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'calf-foam-roll'], focus: 'Mobility Focus' },
          { day: 'Day 3', exercises: ['ice-massage', 'ankle-rom', 'gastrocnemius-stretch'], focus: 'Gentle Movement' }
        ]},
        { week: 3, phase: 'Phase 1: Begin Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'calf-foam-roll', 'ice-massage'], focus: 'Gentle Isometric' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'single-leg-balance', 'soleus-stretch'], focus: 'Light Load' },
          { day: 'Day 3', exercises: ['ankle-rom', 'gastrocnemius-stretch', 'calf-foam-roll'], focus: 'Active Recovery' }
        ]},
        // Week 4-6: Phase 2
        { week: 4, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'single-leg-balance'], focus: 'Build Foundation' },
          { day: 'Day 2', exercises: ['heel-walks', 'toe-walks', 'gastrocnemius-stretch'], focus: 'Functional Strength' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'soleus-stretch', 'ice-massage'], focus: 'Recovery' }
        ]},
        { week: 5, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-balance'], focus: 'Eccentric Introduction' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'soleus-stretch'], focus: 'Varied Loading' },
          { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch', 'calf-foam-roll'], focus: 'Functional Work' }
        ]},
        { week: 6, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'resistance-band-dorsiflexion', 'single-leg-balance'], focus: 'Eccentric Focus' },
          { day: 'Day 2', exercises: ['heel-walks', 'toe-walks', 'soleus-stretch'], focus: 'Functional Integration' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'ice-massage'], focus: 'Active Recovery' }
        ]},
        // Week 7-9: Phase 3
        { week: 7, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Power Development' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Function' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'soleus-stretch', 'gastrocnemius-stretch'], focus: 'Maintenance' }
        ]},
        { week: 8, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-rdl'], focus: 'Full Strength' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'single-leg-balance', 'heel-walks'], focus: 'Functional Integration' },
          { day: 'Day 3', exercises: ['toe-walks', 'soleus-stretch', 'calf-foam-roll'], focus: 'Active Recovery' }
        ]},
        { week: 9, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'resistance-band-dorsiflexion'], focus: 'Peak Performance' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'heel-walks', 'toe-walks'], focus: 'Full Function' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Ready for Return' }
        ]}
      ],
      4: [
        // Week 1-3: Phase 1
        { week: 1, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
          { day: 'Day 3', exercises: ['ice-massage', 'soleus-stretch'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'ankle-rom'], focus: 'Gentle Movement' }
        ]},
        { week: 2, phase: 'Phase 1: Pain Management', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Continued Relief' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
          { day: 'Day 3', exercises: ['soleus-stretch', 'calf-foam-roll'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['ice-massage', 'ankle-rom'], focus: 'Gentle Work' }
        ]},
        { week: 3, phase: 'Phase 1: Begin Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'ice-massage'], focus: 'Gentle Isometric' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'gastrocnemius-stretch'], focus: 'Light Strength' },
          { day: 'Day 3', exercises: ['single-leg-balance', 'calf-foam-roll'], focus: 'Balance' },
          { day: 'Day 4', exercises: ['ankle-rom', 'soleus-stretch'], focus: 'Active Recovery' }
        ]},
        // Week 4-6: Phase 2
        { week: 4, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion'], focus: 'Build Strength' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'heel-walks'], focus: 'Functional Work' },
          { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch'], focus: 'Movement' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        { week: 5, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-balance'], focus: 'Eccentric Start' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks'], focus: 'Strength' },
          { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch'], focus: 'Functional' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch', 'ice-massage'], focus: 'Recovery' }
        ]},
        { week: 6, phase: 'Phase 2: Progressive Load', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'resistance-band-dorsiflexion', 'single-leg-balance'], focus: 'Eccentric Focus' },
          { day: 'Day 2', exercises: ['heel-walks', 'toe-walks'], focus: 'Functional Load' },
          { day: 'Day 3', exercises: ['seated-calf-raise-isometric', 'gastrocnemius-stretch'], focus: 'Maintain' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        // Week 7-9: Phase 3
        { week: 7, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Power' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Load' },
          { day: 'Day 3', exercises: ['seated-calf-raise-isometric', 'gastrocnemius-stretch'], focus: 'Maintain Strength' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        { week: 8, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-rdl'], focus: 'Max Strength' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'single-leg-balance', 'heel-walks'], focus: 'Integration' },
          { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch'], focus: 'Functional' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        { week: 9, phase: 'Phase 3: Sport Prep', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Peak Performance' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Function' },
          { day: 'Day 3', exercises: ['seated-calf-raise-isometric', 'single-leg-rdl'], focus: 'Strength Maintain' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Ready' }
        ]}
      ]
    },

    // Severe: 12-week program (Weeks 1-4 Phase 1, Weeks 5-8 Phase 2, Weeks 9-12 Phase 3)
    severe: {
      2: [
        // Week 1-4: Phase 1 - Complete rest focus
        { week: 1, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief Only' },
          { day: 'Day 2', exercises: ['ice-massage', 'ankle-rom'], focus: 'Gentle Movement' }
        ]},
        { week: 2, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Continued Relief' },
          { day: 'Day 2', exercises: ['gastrocnemius-stretch', 'soleus-stretch'], focus: 'Gentle Mobility' }
        ]},
        { week: 3, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ankle-rom', 'ice-massage'], focus: 'Pain Management' },
          { day: 'Day 2', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'calf-foam-roll'], focus: 'Mobility Only' }
        ]},
        { week: 4, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'ankle-rom'], focus: 'Recovery Focus' },
          { day: 'Day 2', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Prepare for Loading' }
        ]},
        // Week 5-8: Phase 2 - Begin light loading
        { week: 5, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'ice-massage'], focus: 'Gentle Isometric' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'calf-foam-roll'], focus: 'Light Strength' }
        ]},
        { week: 6, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'single-leg-balance', 'ice-massage'], focus: 'Build Tolerance' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'soleus-stretch'], focus: 'Progressive Load' }
        ]},
        { week: 7, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'calf-foam-roll'], focus: 'Strength Building' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Balance & Flexibility' }
        ]},
        { week: 8, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'ice-massage'], focus: 'Eccentric Introduction' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Functional Movement' }
        ]},
        // Week 9-12: Phase 3 - Progressive rehab
        { week: 9, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-balance', 'calf-foam-roll'], focus: 'Eccentric Focus' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'soleus-stretch'], focus: 'Build Capacity' }
        ]},
        { week: 10, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Posterior Chain' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'toe-walks', 'gastrocnemius-stretch'], focus: 'Functional Strength' }
        ]},
        { week: 11, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-rdl'], focus: 'Near Full Strength' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'single-leg-balance', 'calf-foam-roll'], focus: 'Maintenance' }
        ]},
        { week: 12, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'resistance-band-dorsiflexion'], focus: 'Return Ready' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Final Prep' }
        ]}
      ],
      3: [
        // Week 1-4: Phase 1 - Complete rest focus
        { week: 1, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Gentle Mobility' },
          { day: 'Day 3', exercises: ['ice-massage', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        { week: 2, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Continued Relief' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
          { day: 'Day 3', exercises: ['soleus-stretch', 'calf-foam-roll'], focus: 'Recovery' }
        ]},
        { week: 3, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Management' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Mobility Focus' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Recovery' }
        ]},
        { week: 4, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'ankle-rom'], focus: 'Final Rest Phase' },
          { day: 'Day 2', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Prepare for Loading' },
          { day: 'Day 3', exercises: ['ankle-rom', 'ice-massage'], focus: 'Recovery' }
        ]},
        // Week 5-8: Phase 2 - Begin light loading
        { week: 5, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'ice-massage'], focus: 'Gentle Isometric' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'gastrocnemius-stretch'], focus: 'Light Strength' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'ankle-rom'], focus: 'Active Recovery' }
        ]},
        { week: 6, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'single-leg-balance', 'ice-massage'], focus: 'Build Tolerance' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'soleus-stretch'], focus: 'Progressive Load' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch'], focus: 'Recovery' }
        ]},
        { week: 7, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion', 'single-leg-balance'], focus: 'Strength Building' },
          { day: 'Day 2', exercises: ['heel-walks', 'soleus-stretch'], focus: 'Functional Movement' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'ice-massage'], focus: 'Recovery' }
        ]},
        { week: 8, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'ice-massage'], focus: 'Eccentric Introduction' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Functional Movement' },
          { day: 'Day 3', exercises: ['single-leg-balance', 'calf-foam-roll'], focus: 'Balance & Recovery' }
        ]},
        // Week 9-12: Phase 3 - Progressive rehab
        { week: 9, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'resistance-band-dorsiflexion', 'single-leg-balance'], focus: 'Eccentric Focus' },
          { day: 'Day 2', exercises: ['heel-walks', 'toe-walks', 'soleus-stretch'], focus: 'Build Capacity' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch'], focus: 'Recovery' }
        ]},
        { week: 10, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Posterior Chain' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Functional Strength' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'soleus-stretch', 'gastrocnemius-stretch'], focus: 'Maintenance' }
        ]},
        { week: 11, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-rdl'], focus: 'Near Full Strength' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'single-leg-balance', 'heel-walks'], focus: 'Integration' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        { week: 12, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'resistance-band-dorsiflexion'], focus: 'Peak Strength' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'heel-walks', 'toe-walks'], focus: 'Full Function' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Ready for Return' }
        ]}
      ],
      4: [
        // Week 1-4: Phase 1
        { week: 1, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Relief' },
          { day: 'Day 2', exercises: ['ankle-rom'], focus: 'Gentle Movement' },
          { day: 'Day 3', exercises: ['ice-massage', 'gastrocnemius-stretch'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Mobility' }
        ]},
        { week: 2, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Continued Relief' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
          { day: 'Day 3', exercises: ['ice-massage', 'soleus-stretch'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'ankle-rom'], focus: 'Gentle Work' }
        ]},
        { week: 3, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['ice-massage', 'calf-foam-roll'], focus: 'Pain Management' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Mobility' },
          { day: 'Day 3', exercises: ['soleus-stretch', 'calf-foam-roll'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['ice-massage', 'ankle-rom'], focus: 'Gentle Movement' }
        ]},
        { week: 4, phase: 'Phase 1: Complete Rest from Impact', days: [
          { day: 'Day 1', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Final Rest' },
          { day: 'Day 2', exercises: ['ankle-rom', 'gastrocnemius-stretch'], focus: 'Prepare' },
          { day: 'Day 3', exercises: ['soleus-stretch', 'calf-foam-roll'], focus: 'Mobility' },
          { day: 'Day 4', exercises: ['ice-massage', 'ankle-rom'], focus: 'Recovery' }
        ]},
        // Week 5-8: Phase 2
        { week: 5, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'ice-massage'], focus: 'Gentle Isometric' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'gastrocnemius-stretch'], focus: 'Light Strength' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'ankle-rom'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['soleus-stretch', 'ice-massage'], focus: 'Gentle' }
        ]},
        { week: 6, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'single-leg-balance'], focus: 'Build Tolerance' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks'], focus: 'Progressive Load' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['ankle-rom', 'soleus-stretch'], focus: 'Mobility' }
        ]},
        { week: 7, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'resistance-band-dorsiflexion'], focus: 'Strength Building' },
          { day: 'Day 2', exercises: ['single-leg-balance', 'heel-walks'], focus: 'Functional' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'gastrocnemius-stretch'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['soleus-stretch', 'ankle-rom'], focus: 'Mobility' }
        ]},
        { week: 8, phase: 'Phase 2: Begin Light Loading', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric'], focus: 'Eccentric Start' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks'], focus: 'Functional Movement' },
          { day: 'Day 3', exercises: ['single-leg-balance', 'toe-walks'], focus: 'Balance' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'gastrocnemius-stretch', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        // Week 9-12: Phase 3
        { week: 9, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-balance', 'calf-foam-roll'], focus: 'Eccentric Focus' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'soleus-stretch'], focus: 'Build Capacity' },
          { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch'], focus: 'Functional' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'ice-massage'], focus: 'Recovery' }
        ]},
        { week: 10, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Posterior Chain' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Functional Strength' },
          { day: 'Day 3', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' },
          { day: 'Day 4', exercises: ['gastrocnemius-stretch', 'ankle-rom'], focus: 'Mobility' }
        ]},
        { week: 11, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-isometric', 'seated-calf-raise-eccentric', 'single-leg-rdl'], focus: 'Near Full Strength' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'single-leg-balance', 'heel-walks'], focus: 'Integration' },
          { day: 'Day 3', exercises: ['toe-walks', 'gastrocnemius-stretch'], focus: 'Functional' },
          { day: 'Day 4', exercises: ['calf-foam-roll', 'soleus-stretch'], focus: 'Recovery' }
        ]},
        { week: 12, phase: 'Phase 3: Progressive Rehab', days: [
          { day: 'Day 1', exercises: ['seated-calf-raise-eccentric', 'single-leg-rdl', 'single-leg-balance'], focus: 'Peak Performance' },
          { day: 'Day 2', exercises: ['resistance-band-dorsiflexion', 'heel-walks', 'toe-walks'], focus: 'Full Load' },
          { day: 'Day 3', exercises: ['seated-calf-raise-isometric', 'single-leg-rdl', 'calf-foam-roll'], focus: 'Power' },
          { day: 'Day 4', exercises: ['gastrocnemius-stretch', 'soleus-stretch', 'single-leg-balance'], focus: 'Return Ready' }
        ]}
      ]
    }
  };

  return schedules[severity][availability] || schedules[severity][2];
};

const getExerciseById = (id) => {
  for (const category in EXERCISE_DATABASE) {
    const exercise = EXERCISE_DATABASE[category].find(ex => ex.id === id);
    if (exercise) return exercise;
  }
  return null;
};

export default function ShinSplintRehab() {
  const [activeTab, setActiveTab] = useState('learn'); // 'learn' or 'plan'
  const [step, setStep] = useState('intake');
  const [severity, setSeverity] = useState('');
  const [availability, setAvailability] = useState('');
  const [schedule, setSchedule] = useState([]);

  const [selectedWeek, setSelectedWeek] = useState(0);

  // Now represents a weekday slot index: 0..6 (Mon..Sun)
  const [selectedDay, setSelectedDay] = useState(0);

  const [darkMode, setDarkMode] = useState(false);
  const [showWeekPicker, setShowWeekPicker] = useState(false);

  // Track completion: { weekIndex: { dayIndex: { exerciseId: boolean } } }
  // NOTE: dayIndex is the index in schedule[weekIndex].days (0..availability-1), NOT 0..6
  const [completedExercises, setCompletedExercises] = useState({});

  // Plan start date (used only for date numbers in the weekday strip).
  // You can replace this later with a real user-chosen start date.
  const [planStartDate] = useState(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });

  // Apply dark mode class to document
  React.useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handleGenerateSchedule = () => {
    if (severity && availability) {
      const generatedSchedule = generateSchedule(severity, parseInt(availability, 10));
      setSchedule(generatedSchedule);
      setStep('schedule');
      setSelectedWeek(0);
      setSelectedDay(0);
      setCompletedExercises({});
      setShowWeekPicker(false);
    }
  };

  const handleReset = () => {
    setStep('intake');
    setSeverity('');
    setAvailability('');
    setSchedule([]);
    setSelectedWeek(0);
    setSelectedDay(0);
    setCompletedExercises({});
    setShowWeekPicker(false);
  };

  const toggleExerciseComplete = (weekIndex, dayIndex, exerciseId) => {
    setCompletedExercises((prev) => {
      const prevWeek = prev[weekIndex] ?? {};
      const prevDay = prevWeek[dayIndex] ?? {};
      const current = prevDay[exerciseId] ?? false;

      return {
        ...prev,
        [weekIndex]: {
          ...prevWeek,
          [dayIndex]: {
            ...prevDay,
            [exerciseId]: !current,
          },
        },
      };
    });
  };

  const isPlanDayComplete = (weekIndex, dayIndex) => {
    const week = schedule[weekIndex];
    if (!week) return false;
    const day = week.days[dayIndex];
    if (!day) return false;

    const dayExercises = completedExercises[weekIndex]?.[dayIndex] || {};
    return day.exercises.every((exerciseId) => dayExercises[exerciseId] === true);
  };

  const isExerciseComplete = (weekIndex, dayIndex, exerciseId) => {
    return completedExercises[weekIndex]?.[dayIndex]?.[exerciseId] === true;
  };

  // -------- Calendar helpers (Mon..Sun strip + workout day mapping) --------
  const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const addDays = (date, days) => {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  };

  // For nicer date strip: show Monday-based weeks
  const getWeekStartDate = (weekIndex) => {
    const raw = addDays(planStartDate, weekIndex * 7);
    const jsDay = raw.getDay(); // Sun=0..Sat=6
    const diffToMon = (jsDay + 6) % 7; // Mon->0 ... Sun->6
    const monday = addDays(raw, -diffToMon);
    monday.setHours(0, 0, 0, 0);
    return monday;
  };

  const getSlotDate = (weekIndex, slotIndex) => {
    const weekStart = getWeekStartDate(weekIndex);
    return addDays(weekStart, slotIndex);
  };

  // Map your "availability days/week" onto weekday slots 0..6
  // (This is what makes the strip feel like Strava / Apple Fitness style.)
  const getWorkoutSlotPattern = (daysPerWeek) => {
    const n = Number(daysPerWeek) || 2;
    if (n <= 2) return [0, 3]; // Mon, Thu
    if (n === 3) return [0, 2, 4]; // Mon, Wed, Fri
    if (n === 4) return [0, 1, 3, 5]; // Mon, Tue, Thu, Sat
    if (n === 5) return [0, 1, 2, 3, 4]; // Mon..Fri
    // Fallback
    return [0, 2, 4];
  };

  const workoutSlots = getWorkoutSlotPattern(availability);

  // slotIndex (0..6) -> dayIndex in schedule[week].days (0..availability-1), or null (rest day)
  const getPlanDayIndexForSlot = (slotIndex) => {
    const idx = workoutSlots.indexOf(slotIndex);
    return idx === -1 ? null : idx;
  };

  const selectedPlanDayIndex = getPlanDayIndexForSlot(selectedDay);

  const selectedWeekObj = schedule[selectedWeek];
  const selectedPlanDay =
    selectedWeekObj && selectedPlanDayIndex !== null ? selectedWeekObj.days[selectedPlanDayIndex] : null;

  const weekDone =
    selectedWeekObj?.days?.length > 0
      ? selectedWeekObj.days.every((_, dIdx) => isPlanDayComplete(selectedWeek, dIdx))
      : false;

  // ----------------------------------------------------------------------

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-colors duration-300">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', sans-serif; -webkit-font-smoothing: antialiased; }
        .header-font { font-family: 'Playfair Display', serif; }

        .card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(148, 163, 184, 0.1);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .dark .card {
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid rgba(148, 163, 184, 0.2);
        }
        .card:hover { transform: translateY(-2px); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08); }
        .dark .card:hover { box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4); }

        .btn-primary {
          background: linear-gradient(135deg, #0891b2 0%, #06b6d4 100%);
          transition: all 0.3s ease;
        }
        .btn-primary:hover {
          background: linear-gradient(135deg, #0e7490 0%, #0891b2 100%);
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(8, 145, 178, 0.3);
        }

        .btn-secondary {
          background: white;
          border: 2px solid #e2e8f0;
          transition: all 0.3s ease;
        }
        .dark .btn-secondary {
          background: #1e293b;
          border-color: #475569;
          color: #e2e8f0;
        }
        .btn-secondary:hover { border-color: #0891b2; background: #f0fdfa; transform: translateY(-1px); }
        .dark .btn-secondary:hover { background: #334155; border-color: #06b6d4; }

        .severity-card {
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }
        .severity-card:hover {
          border-color: #0891b2;
          background: linear-gradient(135deg, rgba(8, 145, 178, 0.05) 0%, rgba(6, 182, 212, 0.05) 100%);
        }
        .dark .severity-card:hover {
          background: linear-gradient(135deg, rgba(8, 145, 178, 0.15) 0%, rgba(6, 182, 212, 0.15) 100%);
        }
        .severity-card.active {
          border-color: #0891b2;
          background: linear-gradient(135deg, rgba(8, 145, 178, 0.1) 0%, rgba(6, 182, 212, 0.1) 100%);
          box-shadow: 0 8px 24px rgba(8, 145, 178, 0.2);
        }
        .dark .severity-card.active {
          background: linear-gradient(135deg, rgba(8, 145, 178, 0.2) 0%, rgba(6, 182, 212, 0.2) 100%);
        }

        .exercise-card { animation: slideIn 0.4s ease-out forwards; opacity: 0; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .exercise-card:nth-child(1) { animation-delay: 0.1s; }
        .exercise-card:nth-child(2) { animation-delay: 0.2s; }
        .exercise-card:nth-child(3) { animation-delay: 0.3s; }
        .exercise-card:nth-child(4) { animation-delay: 0.4s; }
        .exercise-card:nth-child(5) { animation-delay: 0.5s; }

        .fade-in { animation: fadeIn 0.6s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-8 fade-in relative">
          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="absolute right-0 top-0 p-3 rounded-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 hover:scale-110 transition-all shadow-lg"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun size={24} className="text-amber-500" /> : <Moon size={24} className="text-slate-700 dark:text-slate-200" />}
          </button>

          <h1 className="header-font text-5xl font-bold text-slate-900 dark:text-white mb-3">
            ShinStrong
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">Evidence-based rehabilitation, simplified</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-2xl p-2 border border-slate-200 dark:border-slate-600">
            <button
              onClick={() => setActiveTab('learn')}
              className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'learn'
                  ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow-lg'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📚 Learn
            </button>
            <button
              onClick={() => setActiveTab('plan')}
              className={`px-8 py-3 rounded-xl font-semibold transition-all ${
                activeTab === 'plan'
                  ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-white shadow-lg'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              💪 My Plan
            </button>
          </div>
        </div>

{/* Learn Tab Content */}
        {activeTab === 'learn' && (
          <div className="fade-in">
            {/* Hero Section */}
            <div className="card rounded-3xl p-8 mb-8 bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 border-2 border-cyan-200 dark:border-cyan-700">
              <h2 className="header-font text-3xl font-bold text-slate-900 dark:text-white mb-4">
                The Science Behind Your Recovery
              </h2>
              <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                Every exercise and protocol in ShinStrong is backed by peer-reviewed 
                research from leading sports medicine journals and clinical PT guidelines. Here's what the science says 
                about actually fixing shin splints.
              </p>
            </div>

            {/* Key Finding #1 */}
            <div className="card rounded-2xl p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">🎯</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">The Soleus Muscle is Everything</h3>
                  <p className="text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                    Research shows the soleus muscle specifically reduces the bending forces your tibia experiences during 
                    impact. This is THE critical finding. Standing calf raises don't target it effectively - you need 
                    <span className="font-semibold"> seated calf work with your knee bent</span>.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg border-l-4 border-cyan-500">
                    <p className="text-sm text-slate-600 dark:text-slate-300 italic">
                      "Soleus helps to reduce the bending force that the tibia experiences during impact which is thought 
                      to be key to the development of bone stress injury" — Warden et al., 2014
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Finding #2 */}
            <div className="card rounded-2xl p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">⏱️</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Isometric Holds Heal Tissues</h3>
                  <p className="text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                    Holding a position for 45-60 seconds isn't just about strength - it's about tissue healing. 
                    This triggers something called <span className="font-semibold">mechanotransduction</span>, where 
                    sustained tension tells your cells to build stronger collagen fibers.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Why it works:</p>
                    <ul className="text-sm text-slate-700 dark:text-slate-200 space-y-1 ml-4">
                      <li>• Calms down inflamed tendons and bone attachments</li>
                      <li>• Builds tissue capacity without excessive load</li>
                      <li>• Promotes collagen synthesis and organization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Finding #3 */}
            <div className="card rounded-2xl p-8 mb-6">
              <div className="flex items-start gap-4">
                <div className="text-4xl">🔗</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">It's Not Just Your Shins</h3>
                  <p className="text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                    Systematic reviews show that hip and glute weakness are major risk factors for shin splints. 
                    Your body is a kinetic chain - when your hips are weak, your shins have to work overtime.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Risk factors identified by research:</p>
                    <ul className="text-sm text-slate-700 dark:text-slate-200 space-y-1 ml-4">
                      <li>• Reduced hip external rotation range of motion</li>
                      <li>• Glute medius weakness</li>
                      <li>• High navicular drop (flat feet)</li>
                      <li>• Previous history of shin splints</li>
                    </ul>
                    <p className="text-xs text-slate-500 mt-3 italic">Source: Reinking et al., 2017 - Meta-analysis of MTSS risk factors</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recovery Timeline */}
            <div className="card rounded-2xl p-8 mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">📅 How Long Will This Take?</h3>
              <p className="text-slate-700 dark:text-slate-200 mb-6 leading-relaxed">
                Based on the Fredericson MRI grading system used by physical therapists, here's what research shows:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-emerald-50 dark:bg-emerald-900/30 border-2 border-emerald-200 dark:border-emerald-600 rounded-xl p-6">
                  <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">2-4 weeks</div>
                  <div className="font-semibold text-slate-900 dark:text-white mb-2">Mild (Grade 1-2)</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Diffuse tenderness, can start strengthening early</p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-900/30 border-2 border-amber-200 dark:border-amber-600 rounded-xl p-6">
                  <div className="text-3xl font-bold text-amber-700 dark:text-amber-400 mb-2">6-9 weeks</div>
                  <div className="font-semibold text-slate-900 dark:text-white mb-2">Moderate (Grade 3)</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Localized pain, need extended pain management phase</p>
                </div>
                <div className="bg-red-50 dark:bg-red-900/30 border-2 border-red-200 dark:border-red-600 rounded-xl p-6">
                  <div className="text-3xl font-bold text-red-700 dark:text-red-400 mb-2">12+ weeks</div>
                  <div className="font-semibold text-slate-900 dark:text-white mb-2">Severe (Grade 4)</div>
                  <p className="text-sm text-slate-600 dark:text-slate-300">Visible fracture line on MRI, may require casting</p>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg">
                <p className="text-sm text-slate-600 dark:text-slate-300 italic">
                  Trying to rush these timelines is the #1 cause of chronic shin splints. Trust the process.
                </p>
              </div>
            </div>

            {/* The 10% Rule */}
            <div className="card rounded-2xl p-8 mb-6">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">📈 The 10% Rule</h3>
              <p className="text-slate-700 dark:text-slate-200 mb-4 leading-relaxed">
                Clinical guidelines from Saint Louis University and systematic reviews consistently recommend the same thing: 
                <span className="font-semibold"> increase your training volume by no more than 10-15% per week</span>.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-500">
                  <p className="font-semibold text-slate-900 mb-1">✓ Good progression:</p>
                  <p className="text-sm text-slate-700">Week 1: 10 reps → Week 2: 11 reps → Week 3: 12 reps</p>
                </div>
                <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                  <p className="font-semibold text-slate-900 mb-1">✗ Too aggressive:</p>
                  <p className="text-sm text-slate-700">Week 1: 10 reps → Week 2: 15 reps → Re-injury</p>
                </div>
              </div>
            </div>

            {/* What Doesn't Work */}
            <div className="card rounded-2xl p-8 mb-6 border-2 border-amber-200">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">❌ What Research Says DOESN'T Work</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">Compression Stockings</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    A randomized trial by Moen et al. (2012) found "no significant effect" of compression stockings 
                    versus no stockings. Save your money.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">Rest Alone</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Rest reduces pain but doesn't fix the underlying weakness. You need progressive strengthening 
                    to prevent recurrence.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white mb-1">Stretching in Acute Phase</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Guidelines recommend avoiding excessive calf stretching in the first 2 weeks - it can worsen 
                    symptoms by pulling on already irritated tissues.
                  </p>
                </div>
              </div>
            </div>

            {/* Research Sources */}
            <div className="card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">📚 Key Research Sources</h3>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <p>• Saint Louis University MTSS Clinical Guidelines (2019) - Comprehensive PT protocol</p>
                <p>• Winters et al. (2013) - Systematic review of MTSS treatment, Sports Medicine</p>
                <p>• Moen et al. (2012) - Randomized trial on MTSS treatment in athletes</p>
                <p>• Reinking et al. (2017) - Meta-analysis of MTSS risk factors, Sports Health</p>
                <p>• Fredericson et al. (1995) - MRI grading system, American Journal of Sports Medicine</p>
                <p>• Warden et al. (2014) - Tibial loading and bone stress research</p>
              </div>
            </div>

            {/* CTA to Plan Tab */}
            <div className="text-center mt-12">
              <button
                onClick={() => setActiveTab('plan')}
                className="btn-primary text-white px-12 py-4 rounded-full font-semibold text-lg inline-flex items-center gap-2"
              >
                Ready to Start Your Plan
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Plan Tab */}
        {activeTab === 'plan' && (
          <>
            {step === 'intake' && (
              <div className="max-w-2xl mx-auto fade-in">
                {/* Severity */}
                <div className="mb-8">
                  <h2 className="header-font text-2xl font-semibold text-slate-900 dark:text-white mb-4">
                    How severe are your symptoms?
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { value: 'mild', label: 'Mild', desc: 'Occasional discomfort during or after activity' },
                      { value: 'moderate', label: 'Moderate', desc: 'Regular pain that affects training' },
                      { value: 'severe', label: 'Severe', desc: 'Significant pain during daily activities' },
                    ].map((option) => (
                      <div
                        key={option.value}
                        onClick={() => setSeverity(option.value)}
                        className={`severity-card card rounded-2xl p-6 ${severity === option.value ? 'active' : ''}`}
                      >
                        <h3 className="font-semibold text-slate-900 dark:text-white text-lg mb-2">{option.label}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300">{option.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div className="mb-8">
                  <h2 className="header-font text-2xl font-semibold text-slate-900 dark:text-white mb-4">
                    How many days per week can you commit?
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[2, 3, 4, 5].map((days) => (
                      <div
                        key={days}
                        onClick={() => setAvailability(days.toString())}
                        className={`severity-card card rounded-2xl p-6 text-center ${
                          availability === days.toString() ? 'active' : ''
                        }`}
                      >
                        <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{days}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-300">days/week</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Generate */}
                <div className="text-center mt-10">
                  <button
                    onClick={handleGenerateSchedule}
                    disabled={!severity || !availability}
                    className="btn-primary text-white px-10 py-4 rounded-full font-semibold text-lg inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Generate My Plan
                    <ArrowRight size={20} />
                  </button>
                </div>

                <div className="mt-12 p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur rounded-2xl border border-slate-200 dark:border-slate-600">
                  <div className="flex items-start gap-3">
                    <Info size={24} className="text-cyan-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Evidence-Based Approach</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                        Our exercise protocols are derived from peer-reviewed research on shin splint rehabilitation,
                        focusing on progressive loading, muscle balance, and mobility optimization.
                      </p>
                      <button
                        onClick={() => setActiveTab('learn')}
                        className="text-sm text-cyan-600 hover:text-cyan-700 font-semibold underline"
                      >
                        Read the full research breakdown →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 'schedule' && (
              <div className="fade-in">
                {/* Header */}
                <div className="text-center mb-8">
                  <h2 className="header-font text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    Your {schedule.length}-Week Rehab Program
                  </h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-4">
                    {severity.charAt(0).toUpperCase() + severity.slice(1)} symptoms • {availability} days per week
                  </p>
                </div>

                {/* Week selector + weekday strip */}
                <div className="max-w-3xl mx-auto mb-8">
                  {/* Week selector */}
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <button
                      onClick={() => setShowWeekPicker(true)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-600 backdrop-blur text-slate-900 dark:text-white font-semibold"
                    >
                      Week {selectedWeek + 1}/{schedule.length}
                      <ChevronDown size={18} className="opacity-80" />
                      {weekDone && (
                        <span className="ml-1 text-emerald-600 dark:text-emerald-400 font-bold">✓</span>
                      )}
                    </button>
                  </div>

                  {/* Day strip: Mon..Sun */}
                  <div className="flex justify-between gap-2 px-2">
                    {DAY_LABELS.map((label, slotIndex) => {
                      const isSelected = selectedDay === slotIndex;
                      const dateObj = getSlotDate(selectedWeek, slotIndex);
                      const planDayIndex = getPlanDayIndexForSlot(slotIndex);
                      const isWorkoutDay = planDayIndex !== null;
                      const done = isWorkoutDay ? isPlanDayComplete(selectedWeek, planDayIndex) : false;

                      return (
                        <button
                          key={label}
                          onClick={() => setSelectedDay(slotIndex)}
                          className={`flex-1 rounded-2xl px-2 py-3 text-center transition-all border
                            ${
                              isSelected
                                ? 'bg-white dark:bg-slate-700 border-cyan-400 ring-2 ring-cyan-400'
                                : 'bg-white/40 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:bg-white/60 dark:hover:bg-slate-800/60'
                            }`}
                        >
                          <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">{label}</div>

                          <div
                            className={`mt-1 text-lg font-bold ${
                              isSelected ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            {dateObj.getDate()}
                          </div>

                          {/* Completion indicator */}
                          <div className="mt-1 flex justify-center">
                            {isWorkoutDay ? (
                              done ? (
                                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
                              ) : (
                                <span className="inline-block w-2.5 h-2.5 rounded-full bg-slate-300/60 dark:bg-slate-600/60" />
                              )
                            ) : (
                              <span className="inline-block w-2.5 h-2.5 rounded-full bg-transparent border border-slate-300/50 dark:border-slate-600/50" />
                            )}
                          </div>

                          {/* Workout tag */}
                          <div className="mt-1 text-[10px] font-semibold">
                            {isWorkoutDay ? (
                              <span className="text-cyan-700 dark:text-cyan-300">WORK</span>
                            ) : (
                              <span className="text-slate-400 dark:text-slate-500">REST</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Week picker modal (list of weeks) */}
                {showWeekPicker && (
                  <div className="fixed inset-0 z-50">
                    <button
                      onClick={() => setShowWeekPicker(false)}
                      className="absolute inset-0 bg-black/50"
                      aria-label="Close week picker"
                    />

                    <div className="absolute left-1/2 -translate-x-1/2 bottom-4 w-[92vw] max-w-md max-h-[75vh] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
                      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-700">
                        <div className="font-bold text-slate-900 dark:text-white">Select Week</div>
                        <button
                          onClick={() => setShowWeekPicker(false)}
                          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <X size={18} className="text-slate-600 dark:text-slate-300" />
                        </button>
                      </div>

                      <div className="overflow-y-auto">
                        {schedule.map((week, idx) => {
                          const selected = idx === selectedWeek;
                          const wkDone = week.days.every((_, dIdx) => isPlanDayComplete(idx, dIdx));

                          return (
                            <button
                              key={idx}
                              onClick={() => {
                                setSelectedWeek(idx);
                                setSelectedDay(0);
                                setShowWeekPicker(false);
                              }}
                              className={`w-full flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800 text-left
                                ${selected ? 'bg-slate-50 dark:bg-slate-800/60' : 'bg-transparent'}`}
                            >
                              <div>
                                <div className="text-lg font-semibold text-slate-900 dark:text-white">
                                  Week {idx + 1}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  {week.phase}
                                </div>
                              </div>

                              <div
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center
                                  ${selected ? 'border-cyan-400' : 'border-slate-300 dark:border-slate-600'}`}
                              >
                                {wkDone && <span className="w-3 h-3 rounded-full bg-emerald-500" />}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Day content */}
                <div className="max-w-5xl mx-auto">
                  <div className="card rounded-2xl p-8">
                    {/* If rest day */}
                    {selectedPlanDayIndex === null || !selectedPlanDay ? (
                      <div className="text-center">
                        <div className="text-3xl mb-2">🛌</div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                          Rest / Off Day
                        </h4>
                        <p className="text-slate-600 dark:text-slate-300">
                          No rehab session scheduled today. If you’re feeling good, an easy walk + gentle mobility is fine.
                        </p>
                      </div>
                    ) : (
                      <>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                          {selectedPlanDay.day} — {selectedPlanDay.focus}
                        </h4>

                        <div className="space-y-4">
                          {selectedPlanDay.exercises.map((exerciseId) => {
                            const exercise = getExerciseById(exerciseId);
                            if (!exercise) return null;

                            const done = isExerciseComplete(selectedWeek, selectedPlanDayIndex, exerciseId);

                            return (
                              <div
                                key={exerciseId}
                                className={`exercise-card border-2 rounded-xl p-5 transition-all ${
                                  done
                                    ? 'bg-emerald-50 dark:bg-emerald-900/30 border-emerald-400'
                                    : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-600'
                                }`}
                              >
                                <div className="flex items-start gap-4">
                                  {/* Checkbox */}
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleExerciseComplete(selectedWeek, selectedPlanDayIndex, exerciseId);
                                    }}
                                    className={`flex-shrink-0 w-8 h-8 rounded-lg border-2 flex items-center justify-center transition-all ${
                                      done
                                        ? 'bg-emerald-500 border-emerald-500'
                                        : 'border-slate-300 dark:border-slate-500 hover:border-cyan-500'
                                    }`}
                                  >
                                    {/* This is already visible in dark mode because it’s white on green */}
                                    {done && <CheckCircle size={20} className="text-white" />}
                                  </button>

                                  <div className="flex-1">
                                    <h5
                                      className={`font-semibold text-lg ${
                                        done
                                          ? 'line-through text-slate-500 dark:text-slate-400'
                                          : 'text-slate-900 dark:text-white'
                                      }`}
                                    >
                                      {exercise.name}
                                    </h5>

                                    {exercise.gifUrl && (
                                      <div className="mt-3 mb-3 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-700/30">
                                        <img
                                          src={exercise.gifUrl}
                                          alt={`How to do ${exercise.name}`}
                                          className="w-full h-auto object-contain max-h-[70vh]"
                                        />
                                      </div>
                                    )}

                                    <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-200 mb-2">
                                      <Calendar size={16} className="text-cyan-600" />
                                      <span className="font-medium">{exercise.duration}</span>
                                      <span className="text-slate-500 dark:text-slate-400">•</span>
                                      <span>{exercise.sets}</span>
                                    </div>

                                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                                      {exercise.description}
                                    </p>

                                    {exercise.progression && (
                                      <p className="text-xs text-cyan-600 mb-2">↗ {exercise.progression}</p>
                                    )}

                                    <div className="pt-2 border-t border-slate-200 dark:border-slate-600">
                                      <p className="text-xs text-slate-500 dark:text-slate-400 italic">
                                        {exercise.evidence}
                                      </p>
                                    </div>

                                    {exercise.note && (
                                      <div className="mt-2 p-2 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-600 rounded">
                                        <p className="text-xs text-amber-800 dark:text-amber-200">⚠️ {exercise.note}</p>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Day complete */}
                        {isPlanDayComplete(selectedWeek, selectedPlanDayIndex) && (
                          <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-900/30 border-2 border-emerald-400 dark:border-emerald-600 rounded-xl text-center">
                            <div className="text-3xl mb-2">🎉</div>
                            <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                              Day Complete! Great work!
                            </p>
                            <p className="text-sm text-emerald-700 dark:text-emerald-300 mt-1">
                              Tap another workout day above whenever you’re ready.
                            </p>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-4 justify-center mt-8">
                    <button onClick={handleReset} className="btn-secondary px-8 py-3 rounded-full font-semibold">
                      Create New Plan
                    </button>
                  </div>

                  {/* Evidence-Based Guidelines */}
                  <div className="mb-8 p-6 bg-gradient-to-br from-cyan-50 to-blue-50 border border-cyan-200 rounded-2xl">
                    <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <Info size={20} className="text-cyan-600" />
                      The 10% Rule: Progressive Loading
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed mb-3">
                      Research shows the safest progression is <span className="font-semibold">10-15% increase per week</span> in 
                      exercise volume. This allows tissue adaptation without overload. Start conservatively - if pain increases 
                      during or 24 hours after exercise, reduce intensity by one step.
                    </p>
                    <p className="text-xs text-slate-600 mb-2 italic">
                      Source: Saint Louis University MTSS Clinical Guidelines (2019), Barton et al. (2016)
                    </p>
                    <button
                      onClick={() => setActiveTab('learn')}
                      className="text-sm text-cyan-600 hover:text-cyan-700 font-semibold underline"
                    >
                      Learn more about the science behind your plan →
                    </button>
                  </div>

                  {/* Tips Section */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="card rounded-2xl p-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-3">🎯 Soleus is Key</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        The soleus muscle reduces tibial bending forces during impact. Seated calf work (not standing) is 
                        critical for MTSS recovery - it's the #1 exercise backed by research.
                      </p>
                    </div>
                    <div className="card rounded-2xl p-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-3">⏱️ Isometric Loading</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        45-60 second isometric holds promote collagen healing through mechanotransduction - 
                        a fancy way of saying "holding still makes tissues stronger."
                      </p>
                    </div>
                    <div className="card rounded-2xl p-6">
                      <h3 className="font-semibold text-slate-900 dark:text-white mb-3">📊 Track Soreness</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        If pain during warmup goes away: proceed. If it continues or worsens: take 2 days off 
                        and drop back one level. Same-day soreness is okay; next-day pain means rest.
                      </p>
                    </div>
                  </div>

                  {/* Expected Timeline */}
                  <div className="card rounded-2xl p-6">
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-4">📅 Expected Recovery Timeline</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <div className="text-2xl font-bold text-cyan-600 mb-1">2-4 weeks</div>
                        <div className="text-sm text-slate-600 dark:text-slate-300">Mild symptoms (Grade 1-2)</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-amber-600 mb-1">6-9 weeks</div>
                        <div className="text-sm text-slate-600 dark:text-slate-300">Moderate symptoms (Grade 3)</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-red-600 mb-1">12+ weeks</div>
                        <div className="text-sm text-slate-600 dark:text-slate-300">Severe symptoms (Grade 4)</div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-4 italic">
                      Based on Fredericson MRI grading system and systematic review by Winters et al. (2013). 
                      Individual recovery varies with compliance and initial severity.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
