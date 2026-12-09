INSERT INTO
    users (
        system_id,
        fname,
        lname,
        email,
        type,
        semester_group,
        project,
        active,
        view_only,
        profile_info,
        last_login,
        prev_login
    )
VALUES
    (
        'glados',
        'Admin',
        'Account',
        'adminB@rit.edu',
        'admin',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"", "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-15 10:23:45'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-11-30 09:12:34')
        ),
        (
        'myeyes',
        'Light',
        'Mode',
        'lma@admin.edu',
        'admin',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"", "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 14:05:12'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-20 16:45:00')
        ),
        (
        'cave',
        'View Only',
        'Admin',
        'viewonly@admin.edu',
        'admin',
        NULL,
        NULL,
        '',
        'TRUE',
        '{"additional_info":"", "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 14:05:12'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-20 16:45:00')
        ),
        (
        'wheatley',
        'View Only',
        'Student',
        'viewonly@Student.edu',
        'student',
        NULL,
        NULL,
        '',
        'TRUE',
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-02 08:30:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-15 07:20:10')
        ),
        (
        'ViewOnlyCoach',
        'View Only',
        'Coach',
        'viewonly@Coach.edu',
        'coach',
        NULL,
        NULL,
        '',
        'TRUE',
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-25 12:00:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 11:11:11')
        ),
        (
        'jod1234',
        'John',
        'Doe',
        'john.doe@mail.edu',
        'coach',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"Office hours: Mon 2-4 PM", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0101"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-18 09:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-28 08:30:00')
        ),
        (
        'del1234',
        'David',
        'Lee',
        'david.lee@mail.edu',
        'coach',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"Office hours: Tue 10 AM-12 PM", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-12 13:22:10'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-30 10:10:10')
        ),
        (
        'lam4821',
        'Laura',
        'Martin',
        'laura.martin@mail.edu',
        'coach',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"Office hours: Wed 1-3 PM", "preferred_contact":{"method":"other", "label":"Slack", "value":"@laura.martin"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-20 15:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-25 14:00:00')
        ),
        (
        'joh1234',
        'John',
        'Smith',
        'john.smith@mail.edu',
        'coach',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"Office hours: Thu 3-5 PM", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0102"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-05 11:11:11'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-15 10:10:10')
        ),
        (
        'rth4567',
        'Rachel',
        'Thompson',
        'rachel.thompson@mail.edu',
        'coach',
        NULL,
        NULL,
        '',
        0,
        '{"additional_info":"Office hours: Fri 9-11 AM", "preferred_contact":{"method":"other", "label":"Microsoft Teams", "value":"Rachel Thompson"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-28 17:30:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 16:00:00')
        ),

        -- students

        (
        'miku99',
        'Miku',
        'Hatsune',
        'miku.hatsune@mail.edu',
        'student',
        1,
        '1_groweasy',
        '',
        0,
        '{"additional_info":"Pronouns: she/her", "preferred_contact":{"method":"other", "label":"Discord", "value":"miku_h"}, "dark_mode":false, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-15 08:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-20 07:00:00')
        ),
        (
        'cs1290',
        'Cloud',
        'Strife',
        'cloud.strife@mail.edu',
        'student',
        1,
        '1_groweasy',
        '',
        0,
        '{"additional_info":"Free weekdays after 6 PM", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0103"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-17 09:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-22 08:30:00')
        ),
        (
        'bt1293',
        'Blaze',
        'Thunder',
        'blaze.thunder@mail.edu',
        'student',
        1,
        '1_groweasy',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-19 10:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-24 09:45:00')
        ),
        (
        'til345',
        'Tifa',
        'Lockhart',
        'tifa.lockhart@mail.edu',
        'student',
        1,
        '1_groweasy',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-21 11:15:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-26 10:15:00')
        ),
        (
        'pb1233',
        'Pixel',
        'Blaze',
        'pixel.blaze@mail.edu',
        'student',
        1,
        '2_smartspark',
        '',
        0,
        '{"additional_info":"Pronouns: they/them", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-23 12:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-28 11:30:00')
        ),
        (
        'sos339',
        'Sonic',
        'Speed',
        'sonic.speed@mail.edu',
        'student',
        1,
        '2_smartspark',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"other", "label":"Snapchat", "value":"sonicspeed"}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-25 13:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-30 12:45:00')
        ),
        (
        'ls2198',
        'Luna',
        'Sparkle',
        'luna.sparkle@mail.edu',
        'student',
        1,
        '2_smartspark',
        '',
        0,
        '{"additional_info":"Busy on Wednesdays", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-27 14:00:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-02 13:00:00')
        ),
        (
        'zfa894',
        'Zack',
        'Fair',
        'zack.fair@mail.edu',
        'student',
        1,
        '2_smartspark',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0104"}, "dark_mode":false, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-29 15:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-04 14:15:00')
        ),
        (
        'mj3281',
        'Mario',
        'Jumpman',
        'mario.jumpman@mail.edu',
        'student',
        1,
        '3_techtitan',
        '',
        0,
        '{"additional_info":"Backend developer", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0105"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-31 16:30:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-06 15:30:00')
        ),
        (
        'ng1312',
        'Neon',
        'Glow',
        'neon.glow@mail.edu',
        'student',
        1,
        '3_techtitan',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-02 17:45:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-08 16:45:00')
        ),
        (
        'ss7238',
        'Solid',
        'Snake',
        'solid.snake@mail.edu',
        'student',
        1,
        '3_techtitan',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"other", "label":"Slack", "value":"@solid.snake"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-04 18:00:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 17:00:00')
        ),
        (
        'sf7493',
        'Teto',
        'Kasane',
        'teto.kasane@mail.edu',
        'student',
        1,
        '3_techtitan',
        '',
        0,
        '{"additional_info":"Night owl, slow replies before noon", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-06 19:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-12 18:15:00')
        ),

        (
        'lh7488',
        'Link',
        'Hero',
        'link.hero@mail.edu',
        'student',
        2,
        '4_buzzboost',
        '',
        0,
        '{"additional_info":"Free Tuesday and Thursday afternoons", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0106"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-13 08:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-18 07:30:00')
        ),
        (
        'gs9947',
        'Glimmer',
        'Star',
        'glimmer.star@mail.edu',
        'student',
        2,
        '4_buzzboost',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-15 09:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-20 08:45:00')
        ),
        (
        'zh7558',
        'Zelda',
        'Hyrule',
        'zelda.hyrule@mail.edu',
        'student',
        2,
        '4_buzzboost',
        '',
        0,
        '{"additional_info":"Pronouns: she/her", "preferred_contact":{"method":"other", "label":"Slack", "value":"@zelda"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-17 10:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-22 09:00:00')
        ),
        (
        'cr8473',
        'Comet',
        'Rush',
        'comet.rush@mail.edu',
        'student',
        2,
        '4_buzzboost',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-19 11:15:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-24 10:15:00')
        ),

        (
        'kp2872',
        'Kirby',
        'Puff',
        'kirby.puff@mail.edu',
        'student',
        3,
        '11_vitavibe',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        NULL,
        NULL
        ),
        (
        'viv910',
        'Vivid',
        'Volt',
        'vivid.volt@mail.edu',
        'student',
        3,
        '11_vitavibe',
        '',
        0,
        '{"additional_info":"Can drive to sponsor visits", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0107"}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-23 13:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-28 12:45:00')
        ),
        (
        'pt7786',
        'Peach',
        'Toadstool',
        'peach.toadstool@mail.edu',
        'student',
        3,
        '11_vitavibe',
        '',
        0,
        '{"additional_info":"Lives on campus, free evenings", "preferred_contact":{"method":"other", "label":"Instagram", "value":"@peach.t"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-25 14:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-30 13:00:00')
        ),
        (
        'bno009',
        'Blitz',
        'Nova',
        'blitz.nova@mail.edu',
        'student',
        3,
        '11_vitavibe',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-27 15:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-02 14:15:00')
        ),

        (
        'saa384',
        'Samus',
        'Aran',
        'samus.aran@mail.edu',
        'student',
        1,
        '5_profitpulse',
        '',
        0,
        '{"additional_info":"Full-stack, strongest in APIs", "preferred_contact":{"method":"other", "label":"Slack", "value":"@samus"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-29 16:30:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-04 15:30:00')
        ),
        (
        'sv3824',
        'Spark',
        'Vibe',
        'spark.vibe@mail.edu',
        'student',
        1,
        '5_profitpulse',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-31 17:45:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-06 16:45:00')
        ),
        (
        'yd8537',
        'Yoshi',
        'Dino',
        'yoshi.dino@mail.edu',
        'student',
        1,
        '5_profitpulse',
        '',
        0,
        '{"additional_info":"Weekends work best", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-02 18:00:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-08 17:00:00')
        ),
        (
        'rr2397',
        'Radiant',
        'Ray',
        'radiant.ray@mail.edu',
        'student',
        1,
        '5_profitpulse',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0108"}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-04 19:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 18:15:00')
        ),

        (
        'lac743',
        'Lara',
        'Croft',
        'lara.croft@mail.edu',
        'student',
        3,
        '6_nextwave',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"other", "label":"Instagram", "value":"@lara.c"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-13 08:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-18 07:30:00')
        ),
        (
        'ns2127',
        'Nix',
        'Storm',
        'nix.storm@mail.edu',
        'student',
        3,
        '6_nextwave',
        '',
        0,
        '{"additional_info":"Part-time job on Fridays", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-15 09:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-20 08:45:00')
        ),
        (
        'dk8008',
        'Donkey',
        'Kong',
        'donkey.kong@mail.edu',
        'student',
        3,
        '6_nextwave',
        '',
        0,
        '{"additional_info":"Pronouns: he/him", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-17 10:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-22 09:00:00')
        ),
        (
        'fb7283',
        'Flash',
        'Bolt',
        'flash.bolt@mail.edu',
        'student',
        3,
        '6_nextwave',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0109"}, "dark_mode":false, "gantt_view":true, "milestone_view":false, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-19 11:15:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-24 10:15:00')
        ),

        (
        'ks6237',
        'Kratos',
        'Spartan',
        'kratos.spartan@mail.edu',
        'student',
        3,
        '12_flexflow',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"other", "label":"Discord", "value":"kratos_s"}, "dark_mode":true, "gantt_view":true, "milestone_view":false, "calendar_view":false}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-21 12:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-26 11:30:00')
        ),
        (
        'ag6726',
        'Aurora',
        'Glow',
        'aurora.glow@mail.edu',
        'student',
        3,
        '12_flexflow',
        '',
        0,
        '{"additional_info":"Frontend and UI design", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-23 13:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-28 12:45:00')
        ),
        (
        'bk6334',
        'Bowser',
        'King',
        'bowser.king@mail.edu',
        'student',
        3,
        '12_flexflow',
        '',
        0,
        '{"additional_info":"Works Monday nights", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0110"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-25 14:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-30 13:00:00')
        ),
        (
        'zef827',
        'Zest',
        'Flicker',
        'zest.flicker@mail.edu',
        'student',
        3,
        '12_flexflow',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-27 15:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-02 14:15:00')
        ),

        (
        'aeg836',
        'Aerith',
        'Gainsborough',
        'aerith.gainsborough@mail.edu',
        'student',
        2,
        '7_carecraze',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0111"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-29 16:30:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-04 15:30:00')
        ),
        (
        'vw9474',
        'Vapor',
        'Wave',
        'vapor.wave@mail.edu',
        'student',
        2,
        '7_carecraze',
        '',
        0,
        '{"additional_info":"Strongest in testing and QA", "preferred_contact":{"method":"other", "label":"Discord", "value":"vaporwave"}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-31 17:45:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-06 16:45:00')
        ),
        (
        'sb9047',
        'Sephiroth',
        'Blade',
        'sephiroth.blade@mail.edu',
        'student',
        2,
        '7_carecraze',
        '',
        0,
        '{"additional_info":"Remote on Fridays, off campus", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-02 18:00:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-08 17:00:00')
        ),
        (
        'nb9374',
        'Nova',
        'Bright',
        'nova.bright@mail.edu',
        'student',
        2,
        '7_carecraze',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-04 19:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 18:15:00')
        ),

        (
        'pks286',
        'Pikachu',
        'Spark',
        'pikachu.spark@mail.edu',
        'student',
        2,
        '8_dataforge',
        '',
        0,
        '{"additional_info":"Available 12 to 4 PM", "preferred_contact":{"method":"other", "label":"Discord", "value":"pika_spark"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-13 08:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-18 07:30:00')
        ),
        (
        'bs6764',
        'Glint',
        'Surge',
        'glint.surge@mail.edu',
        'student',
        2,
        '8_dataforge',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-15 09:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-20 08:45:00')
        ),
        (
        'mps823',
        'Mewtwo',
        'Psi',
        'mewtwo.psi@mail.edu',
        'student',
        2,
        '8_dataforge',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0112"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-17 10:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-22 09:00:00')
        ),
        (
        'sc8924',
        'Shine',
        'Crest',
        'shine.crest@mail.edu',
        'student',
        2,
        '8_dataforge',
        '',
        0,
        '{"additional_info":"Pronouns: they/them", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-19 11:15:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-24 10:15:00')
        ),

        (
        'rf9472',
        'Ryu',
        'Fighter',
        'ryu.fighter@mail.edu',
        'student',
        2,
        '9_ecoedge',
        '',
        0,
        '{"additional_info":"At the gym most mornings", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0113"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-21 12:30:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-26 11:30:00')
        ),
        (
        'ef9474',
        'Ember',
        'Flame',
        'ember.flame@mail.edu',
        'student',
        2,
        '9_ecoedge',
        '',
        0,
        '{"additional_info":"QA and test automation", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-23 13:45:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-28 12:45:00')
        ),
        (
        'cl9346',
        'Chun',
        'Li',
        'chun.li@mail.edu',
        'student',
        2,
        '9_ecoedge',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"other", "label":"WhatsApp", "value":"585-555-0114"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-25 14:00:00'),
        DATETIME(strftime('%Y', DATE('now', '-1 year')) || '-12-30 13:00:00')
        ),
        (
        'sv9373',
        'Sparkle',
        'Vibe',
        'sparkle.vibe@mail.edu',
        'student',
        2,
        '9_ecoedge',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-27 15:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-02 14:15:00')
        ),

        (
        'sor8362',
        'Sora',
        'Keyblade',
        'sora.keyblade@mail.edu',
        'student',
        2,
        '10_trendtide',
        '',
        0,
        '{"additional_info":"Pronouns: he/him", "preferred_contact":{"method":"other", "label":"Discord", "value":"sora_k"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-29 16:30:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-04 15:30:00')
        ),
        (
        'fc9723',
        'Teto',
        'Comet',
        'Teto.comet@mail.edu',
        'student',
        2,
        '10_trendtide',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-01-31 17:45:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-06 16:45:00')
        ),
        (
        'rid732',
        'Riku',
        'Dawn',
        'riku.dawn@mail.edu',
        'student',
        2,
        '10_trendtide',
        '',
        0,
        '{"additional_info":"Prefers meeting over video call", "preferred_contact":{"method":"phone", "label":"", "value":"585-555-0115"}, "dark_mode":true, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-02 18:00:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-08 17:00:00')
        ),
        (
        'bs9047',
        'Blaze',
        'Star',
        'blaze.star@mail.edu',
        'student',
        2,
        '10_trendtide',
        '',
        0,
        '{"additional_info":"", "preferred_contact":{"method":"email", "label":"", "value":""}, "dark_mode":false, "gantt_view":true, "milestone_view":true, "calendar_view":true}',
        DATETIME(strftime('%Y', DATE('now')) || '-02-04 19:15:00'),
        DATETIME(strftime('%Y', DATE('now')) || '-01-10 18:15:00')
        );

-- Four real students per project. Update existing accounts with recognizable
-- game/anime character names instead of inserting a fifth student whose ID
-- may be absent from a partially refreshed database.
UPDATE users SET fname = 'Makoto', lname = 'Niijima', email = 'makoto.niijima@example.edu' WHERE system_id = 'cr8473';
UPDATE users SET fname = 'Kurisu', lname = 'Makise', email = 'kurisu.makise@example.edu' WHERE system_id = 'nb9374';
UPDATE users SET fname = 'Futaba', lname = 'Sakura', email = 'futaba.sakura@example.edu' WHERE system_id = 'sc8924';
UPDATE users SET fname = 'Naoto', lname = 'Shirogane', email = 'naoto.shirogane@example.edu' WHERE system_id = 'sv9373';
UPDATE users SET fname = 'Kaito', lname = 'Momota', email = 'kaito.momota@example.edu' WHERE system_id = 'bs9047';
UPDATE users SET fname = 'Rin', lname = 'Tohsaka', email = 'rin.tohsaka@example.edu' WHERE system_id = 'fb7283';
UPDATE users SET fname = 'Kyoko', lname = 'Kirigiri', email = 'kyoko.kirigiri@example.edu' WHERE system_id = 'bno009';
UPDATE users SET fname = 'Rintaro', lname = 'Okabe', email = 'rintaro.okabe@example.edu' WHERE system_id = 'zef827';

-- Current accounts have rolling recent logins; historical students have logins
-- inside their actual previous-semester window. Previous login precedes last login.
UPDATE users SET
  last_login = CASE
    WHEN type = 'student' AND semester_group = 1 THEN
      DATETIME((SELECT end_date FROM semester_group WHERE semester_id = 1),
               printf('-%d days', 12 + (rowid % 14)), '+12 hours')
    WHEN type = 'student' AND semester_group = 3 THEN
      DATETIME('now', printf('-%d hours', 1 + (rowid % 24)))
    ELSE DATETIME('now', printf('-%d hours', 1 + (rowid % 12)))
  END,
  prev_login = CASE
    WHEN type = 'student' AND semester_group = 1 THEN
      DATETIME((SELECT end_date FROM semester_group WHERE semester_id = 1),
               printf('-%d days', 17 + (rowid % 14)), '+8 hours')
    WHEN type = 'student' AND semester_group = 3 THEN
      DATETIME('now', printf('-%d days', 3 + (rowid % 3)))
    ELSE DATETIME('now', printf('-%d days', 3 + (rowid % 4)))
  END;

-- Populate tooltip data and new dashboard preference fields while retaining
-- individual dark/light mode and other existing dashboard preferences.
UPDATE users SET profile_info = json_set(
  COALESCE(NULLIF(profile_info, ''), '{}'),
  '$.recent_activity_view', json('true'),
  '$.additional_info', CASE
     WHEN type = 'student' AND rowid % 5 = 0 THEN 'Frontend work, accessibility reviews, and sprint planning'
     WHEN type = 'student' AND rowid % 5 = 1 THEN 'Backend APIs, automated tests, and documentation'
     WHEN type = 'student' AND rowid % 5 = 2 THEN 'UI prototypes and team communication'
     WHEN type = 'coach' THEN 'Faculty coach for senior project teams'
     ELSE '' END,
  '$.preferred_contact', CASE
    WHEN rowid % 7 = 0 THEN json_object('method', '', 'label', '', 'value', '')
    WHEN rowid % 5 = 0 THEN json_object('method', 'other', 'label', 'Discord', 'value', lower(fname) || '.' || lower(lname))
    WHEN rowid % 5 = 2 THEN json_object('method', 'phone', 'label', 'Phone', 'value', '(585) 555-01' || printf('%02d', rowid % 100))
    ELSE json_object('method', 'email', 'label', 'Email', 'value', email)
  END
);
-- Keep one explicit disabled-preference account for toggle regression testing.
UPDATE users SET profile_info = json_set(profile_info, '$.recent_activity_view', json('false'))
WHERE system_id = 'myeyes';
