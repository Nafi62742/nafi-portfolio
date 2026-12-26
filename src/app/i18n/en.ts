import { WorkstationI18n, WORKSTATION_I18N } from '@pages/workstation/i18n/workstation.i18n';

/**
 * Schema defining the structure of translation dictionary files.
 */
export interface TranslationSchema {
  nav: {
    home:         string;
    about:        string;
    skills:       string;
    experience:   string;
    projects:     string;
    runmate:      string;
    publications: string;
    education:    string;
    contact:      string;
    resume:       string;
    about_stack:        string;
    jump_to:            string;
    toggle_theme:       string;
    toggle_menu:        string;
    scroll_journey:     string;
    section_waypoints:  string;
  };
  hero: {
    greeting:     string;
    name:         string;
    role:         string;
    roles:        Array<string>;
    tagline:      string;
    tagline_prefix: string;
    tagline_web:    string;
    tagline_mobile: string;
    tagline_cloud:  string;
    location:       string;
    cta_projects: string;
    cta_contact:  string;
    cta_resume:   string;
    scroll_hint:  string;
    pitch_lead:   string;
    pitch_mark:   string;
    pitch_tail:   string;
    pillar_ship:           string;
    pillar_ship_desc:      string;
    pillar_data:           string;
    pillar_data_desc:      string;
    pillar_research:       string;
    pillar_research_desc:  string;
    find_me:      string;
    email_copied: string;
    aria_github:    string;
    aria_linkedin:  string;
    send_email:     string;
    sphere_label:   string;
  };
  about: {
    section_label:      string;
    title:              string;
    eyebrow:            string;
    bio_1:              string;
    bio_2:              string;
    bio_3:              string;
    stat_exp:           string;
    stat_projects:      string;
    stat_databases:     string;
    stat_devops:        string;
    stat_exp_sub:       string;
    stat_projects_sub:  string;
    stat_databases_sub: string;
    stat_devops_sub:    string;
    quick_facts_title:  string;
    role_label:         string;
    role_val:           string;
    location_label:     string;
    location_val:       string;
    education_label:    string;
    education_val:      string;
    focus_label:        string;
    focus_val:          string;
    status_active:      string;
    timezone:             string;
    quote:                string;
    skills_filter_label:  string;
    skills_all:           string;
  };
  skills: {
    section_label: string;
    title:         string;
    subtitle:      string;
    cat_mobile:    string;
    cat_frontend:  string;
    cat_backend:   string;
    cat_database:  string;
    cat_cloud:     string;
    cat_tools:     string;
  };
  experience: {
    section_label:        string;
    title:                string;
    subtitle:             string;
    present:              string;
    internship:           string;
    fulltime:             string;
    contract:             string;
    total_tenure:         string;
    promotion_title:      string;
    promotion_desc:       string;
    career_trajectory:    string;
    joined_xorgeek_title: string;
    joined_xorgeek_desc:  string;
    fast_track:  string;
    core_stack:  string;
  };
  projects: {
    section_label:     string;
    title:             string;
    subtitle:          string;
    view_all:          string;
    tech_used:         string;
    role:              string;
    see_details:       string;
    badge_office:      string;
    badge_personal:    string;
    metric_domain:     string;
    metric_stack:      string;
    metric_status:     string;
    status_production: string;
    status_active:     string;
    subtitle_tpl:      string;
    filter_label:      string;
    filter_all:        string;
    filter_office:     string;
    filter_personal:   string;
    reach_label:       string;
    show_less:         string;
    reach_mobile:  string;
    reach_web:     string;
    reach_cloud:   string;
    reach_game:    string;
    search_label:       string;
    search_placeholder: string;
    search_clear:       string;
    no_results:         string;
    results_one:        string;
    results_tpl:        string;
  };
  runmate: {
    section_label:   string;
    title:           string;
    tagline:         string;
    subtitle:        string;
    playstore_btn:   string;
    appstore_btn:    string;
    website_btn:     string;
    admin_btn:       string;
    tab_runners:     string;
    tab_races:       string;
    tab_organizers:  string;
    tab_tech:        string;
    slider_prev:     string;
    slider_next:     string;
    gallery_hint:    string;
    tech_title:      string;
    my_role:         string;
    get_on:          string;
    download_on:     string;
    enlarge:         string;
    features_label:  string;
    case_study:      string;
    aria_playstore:  string;
    aria_appstore:   string;
  };
  publications: {
    section_label: string;
    title:         string;
    subtitle:      string;
    published_in:  string;
    year:          string;
    authors:       string;
    metric_papers:    string;
    metric_indexed:   string;
    metric_fields:    string;
    insights:         string;
    paper_doi:        string;
    type_conference:  string;
    type_journal:     string;
  };
  education: {
    section_label: string;
    title:         string;
    subtitle:      string;
    gpa:           string;
    cgpa:          string;
    coursework:    string;
    stamp:             string;
    coursework_title:  string;
    modules:           string;
    leadership_title:  string;
  };
  contact: {
    section_label:       string;
    title:               string;
    subtitle:            string;
    name_label:          string;
    name_placeholder:    string;
    email_label:         string;
    email_placeholder:   string;
    message_label:       string;
    message_placeholder: string;
    send_btn:            string;
    sending:             string;
    success_msg:         string;
    error_msg:           string;
    error_fallback:      string;
    or_reach:            string;
    location:            string;
    view_address:        string;
    hide_address:        string;
    open_map:            string;
    channels_title:  string;
    channels_sla:    string;
    copied:          string;
    sent_direct:     string;
  };
  footer: {
    built_by:      string;
    quote:         string;
    quote_author:  string;
    resume:        string;
    workstation:   string;
    fly_away:      string;
    back_to_top:   string;
    nav_label:  string;
  };
  common: {
    breadcrumb:          string;
    fullscreen_preview:  string;
    close_fullscreen:    string;
    view_fullscreen:     string;
    prev_screenshot:     string;
    next_screenshot:     string;
    slide_indicators:    string;
  };
  project_details: {
    back:                string;
    live_platform:       string;
    repository:          string;
    screenshots_slider:  string;
    overview_title:      string;
    overview_subtitle:   string;
    scope_title:         string;
    highlights_title:    string;
    matrix_title:        string;
    matrix_subtitle:     string;
    video_title:         string;
    video_subtitle:      string;
    video_player:        string;
    tech_used:           string;
    specs_title:         string;
    spec_category:       string;
    spec_platform:       string;
    spec_collaboration:  string;
    spec_team_lead:      string;
    spec_core_devs:      string;
    spec_core_dev:       string;
    spec_teammates:      string;
    links_title:         string;
    link_website:        string;
    link_playstore:      string;
    link_appstore:       string;
    link_github:         string;
  };
  publication_details: {
    back:        string;
    paper:       string;
    view:        string;
    abstract:    string;
    overview:    string;
    bibtex:      string;
    dossier:     string;
    venue:       string;
    external:    string;
    open_paper:  string;
    keywords:    string;
    figures:          string;
    figures_credit:   string;
    figure_label:     string;
    figure_enlarge:   string;
    figure_viewer:    string;
    figure_close:     string;
    figure_prev:      string;
    figure_next:      string;
    copy_bibtex:      string;
    bibtex_copied:    string;
    copy:             string;
    copied:           string;
  };
  fly_away: {
    title:                    string;
    back:                     string;
    tab_application:          string;
    tab_scholarship:          string;
    tab_professor:            string;
    tab_migration:            string;
    add:                      string;
    add_application:          string;
    add_scholarship:          string;
    add_professor:            string;
    add_migration:            string;
    edit_application:         string;
    edit_scholarship:         string;
    edit_professor:           string;
    edit_migration:           string;
    empty_application:        string;
    empty_scholarship:        string;
    empty_professor:          string;
    empty_migration:          string;
    name_application:         string;
    name_scholarship:         string;
    name_professor:           string;
    name_migration:           string;
    organisation_application: string;
    organisation_scholarship: string;
    organisation_professor:   string;
    organisation_migration:   string;
    country:                  string;
    intake:                   string;
    opens_on:                 string;
    deadline:                 string;
    amount_application:       string;
    amount_scholarship:       string;
    amount_professor:         string;
    amount_migration:         string;
    in_taka:                  string;
    taka_note:                string;
    link:                     string;
    status:                   string;
    status_researching:       string;
    status_preparing:         string;
    status_submitted:         string;
    status_accepted:          string;
    status_rejected:          string;
    checklist:                string;
    checklist_hint:           string;
    notes:                    string;
    save:                     string;
    cancel:                   string;
    remove:                   string;
    delete:                   string;
    delete_confirm:           string;
    delete_keep:              string;
    opens:                    string;
    due:                      string;
    done:                     string;
    passed:                   string;
    today:                    string;
    day_left:                 string;
    days_left:                string;
    no_deadline:              string;
    open_link:                string;
    edit:                     string;
    website:                  string;
    info:                     string;
    all_entries:              string;
    not_found:                string;
    no_info:                  string;
    group_eligibility:        string;
    group_process:            string;
    group_program:            string;
    group_money:              string;
    group_contacts:           string;
    group_moving:             string;
    group_work:               string;
    section_routes:           string;
    section_points:           string;
    section_calculate:        string;
    section_estimate:         string;
    section_relatives:        string;
    section_steps:            string;
    section_rounds:           string;
    section_changes:          string;
    section_study:            string;
    section_courses:          string;
    section_apply:            string;
    section_timeline:         string;
    section_costs:            string;
    section_funding:          string;
    section_professors:       string;
    section_emails:           string;
    section_visa:             string;
    section_living:           string;
    section_jobs:             string;
    section_careers:          string;
    mail_to:                  string;
    mail_subject:             string;
    copy:                     string;
    copied:                   string;
    copy_email:               string;
    copy_address:             string;
    copy_subject:             string;
    copy_failed:              string;
    storage_note:             string;
    export:                   string;
    import:                   string;
    import_done:              string;
    import_failed:            string;
    save_failed:              string;
  };
  workstation: WorkstationI18n;
}

/**
 * English translation dictionary.
 */
export const EN: TranslationSchema = {
  nav: {
    home:         'Home',
    about:        'About',
    skills:       'Skills',
    experience:   'Experience',
    projects:     'Projects',
    runmate:      'RunMate',
    publications: 'Publications',
    education:    'Education',
    contact:      'Contact',
    resume:       'Resume',
    about_stack:        'About & Stack',
    jump_to:            'Jump to',
    toggle_theme:       'Toggle theme',
    toggle_menu:        'Toggle menu',
    scroll_journey:     'Page scroll journey',
    section_waypoints:  'Section waypoints'
  },
  hero: {
    greeting:      "Hi, I'm",
    name:          'Nafi Ahmed',
    role:          'Software Developer & Data Specialist',
    roles:         ['Software Developer', 'Data Specialist', 'Mobile Developer', 'Cloud Engineer'],
    tagline:       'Building scalable web, mobile & cloud-powered applications from Dhaka, Bangladesh.',
    tagline_prefix: 'Building scalable:',
    tagline_web:    'web',
    tagline_mobile: 'mobile',
    tagline_cloud:  'cloud-powered applications',
    location:       'Dhaka, Bangladesh',
    cta_projects:  'View Projects',
    cta_contact:   'Get In Touch',
    cta_resume:    'Download CV',
    scroll_hint:   'Scroll to explore',
    pitch_lead:    'I turn real-time data into fast, dependable apps — and publish the',
    pitch_mark:    'machine-learning research',
    pitch_tail:    ' behind the models.',
    pillar_ship:           'Store-Ready Apps',
    pillar_ship_desc:      'Live on the App Store & Google Play',
    pillar_data:           'Real-Time Data',
    pillar_data_desc:      'Streams for race telemetry & live bidding',
    pillar_research:       'Applied ML',
    pillar_research_desc:  'Food vision · Face-based BMR · Drought forecasting',
    find_me:       'Find me on',
    email_copied:  'Email copied!',
    aria_github:    'GitHub profile',
    aria_linkedin:  'LinkedIn profile',
    send_email:     'Send email',
    sphere_label:   'Interactive technology sphere with metallic orbital rings'
  },
  about: {
    section_label:      'About Me',
    eyebrow:            'The story so far',
    title:              'Full-Stack Engineer · Mobile · Cloud · AI-Assisted Development',
    bio_1:              'I build production-ready systems across the full stack — Angular web apps, Flutter mobile platforms, and AWS cloud backends. Starting my career as a Flutter and Laravel developer, I expanded into Angular and cloud engineering to deliver scalable end-to-end products.',
    bio_2:              'At XORGeek I have shipped client apps for Japan and Bangladesh. I built XorOne, an HR and attendance app on Google Play, almost single-handedly, was a core developer of RunMate Club with its background GPS tracking and live leaderboards, and was one of the main frontend developers of the Koyama Shokai hospital delivery system. I also set up CI/CD with GitHub and AWS CodeBuild for frontend releases and worked on AWS backends and client domains.',
    bio_3:              'To ship with greater speed and precision, I actively integrate AI tools into my engineering workflow, while continuously expanding my expertise in Node.js backend architectures, payment gateway integrations, and PL/SQL database programming.',
    stat_exp:           'Years Experience',
    stat_projects:      'Projects Delivered',
    stat_databases:     'Published Papers',
    stat_devops:        'Cloud Services',
    stat_exp_sub:       'Production Delivery',
    stat_projects_sub:  'Web & Mobile Apps',
    stat_databases_sub: 'IEEE & Peer-Reviewed',
    stat_devops_sub:    'AWS & Serverless',
    quick_facts_title:  'Quick Overview',
    role_label:         'Current Role',
    role_val:           'Software Developer @ XORGeek',
    location_label:     'Location',
    location_val:       'Dhaka, Bangladesh',
    education_label:    'Education',
    education_val:      'B.Sc. in CSE • AUST',
    focus_label:        'Core Focus',
    focus_val:          'Full-Stack & Cloud Architecture',
    status_active:      'Available for Opportunities',
    timezone:             'GMT+6 • Dhaka',
    quote:                'What doesn\'t kill you makes you stronger.',
    skills_filter_label:  'Filter technologies by domain',
    skills_all:           'All'
  },
  skills: {
    section_label: 'Skills',
    title:         'Technologies I Work With',
    subtitle:      'A production-grade full-stack toolkit — mobile, web, backend, databases, and cloud.',
    cat_mobile:    'Mobile Development',
    cat_frontend:  'Front-End',
    cat_backend:   'Back-End',
    cat_database:  'Databases',
    cat_cloud:     'Cloud & DevOps',
    cat_tools:     'Tools, AI & ML'
  },
  experience: {
    section_label:        'Experience',
    title:                'Professional Journey',
    subtitle:             'From independent project delivery to core enterprise engineering — a chronological timeline of growth.',
    present:              'Present',
    internship:           'Internship',
    fulltime:             'Full-time',
    contract:             'Contract / Projects',
    total_tenure:         'Total Engineering Experience',
    promotion_title:      'Promoted to Full-time Software Developer',
    promotion_desc:       'Transitioned from 2-month internship to core engineering role following high-impact delivery on mobile architecture and backend pipelines.',
    career_trajectory:    'Career Progression',
    joined_xorgeek_title: 'Transitioned to Enterprise Engineering at XORGeek',
    joined_xorgeek_desc:  'Brought hands-on project and mobile architecture experience to deliver production platforms at scale.',
    fast_track:  'Fast-Track Promotion (2 mos)',
    core_stack:  'Core Stack'
  },
  projects: {
    section_label:     'Projects',
    title:             'Things I\'ve Built',
    subtitle:          'A selection of projects spanning web, mobile, and cloud platforms.',
    view_all:          'View All',
    tech_used:         'Technologies',
    role:              'Role & Highlights',
    see_details:       'See Details',
    badge_office:      'XORGeek',
    badge_personal:    'Personal',
    metric_domain:     'Domain',
    metric_stack:      'Core Stack',
    metric_status:     'Status',
    status_production: 'Production',
    status_active:     'Active',
    subtitle_tpl:      '{office} client products shipped at XORGeek and {personal} personal builds — across Android, iOS, web and the cloud.',
    filter_label:      'Filter projects by origin',
    filter_all:        'All',
    filter_office:     'XORGeek',
    filter_personal:   'Personal',
    reach_label:       'Platforms',
    show_less:         'Show Less',
    reach_mobile:  'Mobile',
    reach_web:     'Web',
    reach_cloud:   'Cloud',
    reach_game:    'Game',
    search_label:       'Search projects',
    search_placeholder: 'Search by name, tech or platform',
    search_clear:       'Clear search',
    no_results:         'No projects match “{query}”.',
    results_one:        '1 project found',
    results_tpl:        '{count} projects found'
  },
  runmate: {
    section_label:   'Featured Mobile Application',
    title:           'RunMate Club — Track. Compete. Connect.',
    tagline:         'Smart Marathon Tracking & Running Community Platform',
    subtitle:        'Live GPS tracking with road-snap accuracy, real-time leaderboards, and community running — engineered for individual training, official marathons, and virtual challenges.',
    playstore_btn:   'Google Play',
    appstore_btn:    'App Store',
    website_btn:     'Official Website',
    admin_btn:       'Organizer Admin Hub',
    tab_runners:     'For Runners',
    tab_races:       'Official Races & Events',
    tab_organizers:  'For Organizers & Admin',
    tab_tech:        'Architecture & Security',
    slider_prev:     'Previous slide',
    slider_next:     'Next slide',
    gallery_hint:    'Interactive Showcase • Auto-playing preview',
    tech_title:      'Core Technology Stack & Architecture',
    my_role:         'Core Developer',
    get_on:          'Get it on',
    download_on:     'Download on the',
    enlarge:         'Enlarge screenshot',
    features_label:  'Key features',
    case_study:      'Read the full case study',
    aria_playstore:  'Get RunMate Club on Google Play',
    aria_appstore:   'Download RunMate Club on the App Store'
  },
  publications: {
    section_label: 'Publications',
    title:         'Research & Publications',
    subtitle:      'Peer-reviewed research in Machine Learning and Deep Learning.',
    published_in:  'Published in',
    year:          'Year',
    authors:       'Authors',
    metric_papers:    'Peer-Reviewed Papers',
    metric_indexed:   'IEEE Xplore & Indexed Journals',
    metric_fields:    'Deep Learning, Computer Vision & Time-Series ML',
    insights:         'Insights',
    paper_doi:        'Paper / DOI',
    type_conference:  'IEEE Conference Paper',
    type_journal:     'Journal Article'
  },
  education: {
    section_label: 'Education',
    title:         'Academic Background',
    subtitle:      'My formal education journey.',
    gpa:           'GPA',
    cgpa:          'CGPA',
    coursework:    'Key Coursework',
    stamp:             'B.Sc. · CSE',
    coursework_title:  'Core Syllabus & Coursework',
    modules:           'Modules',
    leadership_title:  'Leadership & Activities'
  },
  contact: {
    section_label:       'Contact',
    title:               'Let\'s Work Together',
    subtitle:            'I\'m currently open to new opportunities. Whether you have a project, a question, or just want to say hello — my inbox is always open.',
    name_label:          'Your Name',
    name_placeholder:    'Enter your name',
    email_label:         'Your Email',
    email_placeholder:   'Enter your email address',
    message_label:       'Message',
    message_placeholder: 'How can I help you? Write your message here...',
    send_btn:            'Send Message',
    sending:             'Sending...',
    success_msg:         'Message sent! I\'ll get back to you soon.',
    error_msg:           'Your message couldn\'t be sent. Please try again, or',
    error_fallback:      'message me on WhatsApp.',
    or_reach:            'Or reach me directly',
    location:            'Location',
    view_address:        'View full address',
    hide_address:        'Hide address',
    open_map:            'Open map',
    channels_title:  'Direct Channels',
    channels_sla:    'Replies within 24h',
    copied:          'Copied!',
    sent_direct:     'Sent directly to Nafi\'s inbox'
  },
  footer: {
    built_by:     'Built by Nafi Ahmed',
    quote:        'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    quote_author: 'Martin Fowler',
    resume:       'Résumé (PDF)',
    workstation:  'Workstation Lab',
    fly_away:     'Fly Away',
    back_to_top:  'Back to top',
    nav_label:  'Footer'
  },
  common: {
    breadcrumb:          'Breadcrumb',
    fullscreen_preview:  'Screenshot fullscreen preview',
    close_fullscreen:    'Close fullscreen view',
    view_fullscreen:     'View fullscreen',
    prev_screenshot:     'Previous screenshot',
    next_screenshot:     'Next screenshot',
    slide_indicators:    'Slide indicators'
  },
  project_details: {
    back:                'Back to Projects',
    live_platform:       'Live Platform',
    repository:          'Repository',
    screenshots_slider:  'Application screenshots slider',
    overview_title:      'Project Overview & Architecture',
    overview_subtitle:   'Executive Summary & Technical Breakdown',
    scope_title:         'Detailed Scope & Implementation',
    highlights_title:    'Key Technical Achievements & Impact',
    matrix_title:        'Platform Feature & Architecture Matrix',
    matrix_subtitle:     'Explore capabilities across Runners, Marathons, Organizer Admin, and Cloud Architecture',
    video_title:         'Video Demonstration',
    video_subtitle:      'Interactive Walkthrough & Feature Demo',
    video_player:        'YouTube video player',
    tech_used:           'Technologies Used',
    specs_title:         'Project Specifications',
    spec_category:       'Category',
    spec_platform:       'Platform Type',
    spec_collaboration:  'Collaboration',
    spec_team_lead:      'Team Lead',
    spec_core_devs:      'Core Developers',
    spec_core_dev:       'Core Developer',
    spec_teammates:      'Engineering Teammates',
    links_title:         'Direct Links',
    link_website:        'Live Website',
    link_playstore:      'Google Play Store',
    link_appstore:       'Apple App Store',
    link_github:         'GitHub Source'
  },
  publication_details: {
    back:        'Back to Publications',
    paper:       'Paper',
    view:        'View Publication',
    abstract:    'Abstract',
    overview:    'Research Overview',
    bibtex:      'BibTeX Citation',
    dossier:     'Publication Dossier',
    venue:       'Venue / Journal',
    external:    'External Access',
    open_paper:  'Open Published Paper',
    keywords:    'Research Keywords',
    figures:          'Figures',
    figures_credit:   'Figures reproduced from',
    figure_label:     'Fig.',
    figure_enlarge:   'Enlarge figure',
    figure_viewer:    'Figure viewer',
    figure_close:     'Close figure',
    figure_prev:      'Previous figure',
    figure_next:      'Next figure',
    copy_bibtex:      'Copy BibTeX',
    bibtex_copied:    'BibTeX Copied',
    copy:             'Copy',
    copied:           'Copied'
  },
  fly_away: {
    title:                    'Fly Away',
    back:                     'Portfolio',
    tab_application:          'Applications',
    tab_scholarship:          'Scholarships',
    tab_professor:            'Professors',
    tab_migration:            'Migration',
    add:                      'Add',
    add_application:          'Add application',
    add_scholarship:          'Add scholarship',
    add_professor:            'Add professor',
    add_migration:            'Add migration option',
    edit_application:         'Edit application',
    edit_scholarship:         'Edit scholarship',
    edit_professor:           'Edit professor',
    edit_migration:           'Edit migration option',
    empty_application:        'No applications yet.',
    empty_scholarship:        'No scholarships yet.',
    empty_professor:          'No professors yet.',
    empty_migration:          'No migration options yet.',
    name_application:         'Program',
    name_scholarship:         'Scholarship name',
    name_professor:           'Professor',
    name_migration:           'Visa or program',
    organisation_application: 'University',
    organisation_scholarship: 'Provider',
    organisation_professor:   'University',
    organisation_migration:   'Government office',
    country:                  'Country',
    intake:                   'Intake',
    opens_on:                 'Opens on',
    deadline:                 'Deadline',
    amount_application:       'Fees',
    amount_scholarship:       'Award',
    amount_professor:         'Funding',
    amount_migration:         'Fees',
    in_taka:                  'In taka',
    taka_note:                'Taka amounts use the Bangladesh Bank rates of {date}. Your bank\'s rate will differ a little.',
    link:                     'Link',
    status:                   'Status',
    status_researching:       'Researching',
    status_preparing:         'Preparing',
    status_submitted:         'Submitted',
    status_accepted:          'Accepted',
    status_rejected:          'Rejected',
    checklist:                'Checklist',
    checklist_hint:           'Document or task',
    notes:                    'Notes',
    save:                     'Save',
    cancel:                   'Cancel',
    remove:                   'Remove',
    delete:                   'Delete',
    delete_confirm:           'Delete for good',
    delete_keep:              'Keep it',
    opens:                    'Opens',
    due:                      'Due',
    done:                     'done',
    passed:                   'Passed',
    today:                    'Due today',
    day_left:                 '1 day left',
    days_left:                '{n} days left',
    no_deadline:              'No deadline',
    open_link:                'Open the link of',
    edit:                     'Edit',
    website:                  'Open website',
    info:                     'Info',
    all_entries:              'All entries',
    not_found:                'This entry is not saved in this browser.',
    no_info:                  'No research for this entry yet.',
    group_eligibility:        'Eligibility',
    group_process:            'Process',
    group_program:            'Program',
    group_money:              'Money',
    group_contacts:           'Contacts',
    group_moving:             'Moving',
    group_work:               'Work',
    section_routes:           'Visa types',
    section_points:           'Points',
    section_calculate:        'Calculate',
    section_estimate:         'My estimate',
    section_relatives:        'Relatives',
    section_steps:            'Steps',
    section_rounds:           'Latest rounds',
    section_changes:          'What is changing',
    section_study:            'Overview',
    section_courses:          'Courses',
    section_apply:            'How to apply',
    section_timeline:         'Timeline',
    section_costs:            'Costs',
    section_funding:          'Funding',
    section_professors:       'Professors',
    section_emails:           'Emails',
    section_visa:             'Study permit',
    section_living:           'Housing',
    section_jobs:             'Part-time jobs',
    section_careers:          'Careers',
    mail_to:                  'To',
    mail_subject:             'Subject',
    copy:                     'Copy',
    copied:                   'Copied',
    copy_email:               'Copy email',
    copy_address:             'Copy address',
    copy_subject:             'Copy subject',
    copy_failed:              'Could not copy. Select the text and copy it by hand.',
    storage_note:             'Your changes are saved in this browser only.',
    export:                   'Export',
    import:                   'Import',
    import_done:              'Entries added or updated:',
    import_failed:            'That file could not be imported. Pick a backup made with Export.',
    save_failed:              'Your browser could not save this. Its storage may be full or blocked.'
  },
  workstation: WORKSTATION_I18N
};

export { WorkstationI18n, WORKSTATION_I18N };
