/**
 * SRM R&D Portal — Authentication & Scope Module
 * Single Source of Truth for Demo User Registry & Role Security
 */

(function (global) {
  'use strict';

  // ─────────────────────────────────────────────────────────────────────────────
  // 22 FLABS HOD PROFILES
  // ─────────────────────────────────────────────────────────────────────────────
  var FLABS_HOD_USERS = [
    { id: 'hod_flabs_mca', name: 'Dr. K. Kalaiselvi', employeeId: 'TSH236', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'MCA & MCA Gen AI', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_bca', name: 'Dr. S. Uma Shankari', employeeId: 'TSH037', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'BCA & BCA Gen AI', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_data_science', name: 'Dr. N. Vijayalakshmi', employeeId: 'T786', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Data Science', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_cs', name: 'Dr. Y. Angeline Christobel', employeeId: 'TSH252', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Computer Science', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_cs_batch2', name: 'Dr. K. Sutha', employeeId: 'T1133', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Computer Science (Batch II)', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_cyber_security', name: 'Dr. J. Jebamalar Tamilselvi', employeeId: 'TSH009', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Cyber Security', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_aiml', name: 'Dr. S. Subbaiah', employeeId: 'TSH118', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'AI & ML', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_mathematics', name: 'Dr. T. Hari Krishnan', employeeId: 'TSH135', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Mathematics', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_biotech_psychology', name: 'Dr. M. Kamaraj', employeeId: 'TSH022', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Biotechnology & Psychology', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_commerce_gen_batch1', name: 'Dr. T. V. Ambuli', employeeId: 'T1102', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Commerce General (Batch I)', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_commerce_gen_cs_batch2', name: 'Dr. J. Kumar', employeeId: 'TSH003', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Commerce General & CS (Batch II)', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_commerce_af', name: 'Dr. V. Deepa', employeeId: 'T855', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Commerce A & F', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_commerce_pa_ism', name: 'Dr. Janis Bibiyana D', employeeId: 'T1115', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Commerce PA & ISM', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_fashion', name: 'Dr. V. Bhanu Rekha', employeeId: 'TSH280', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Fashion Designing', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_viscom', name: 'Dr. Prabakaran V.', employeeId: 'TSH050', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'Visual Communication', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_flabs_lcs', name: 'Dr. T. Sri Devi', employeeId: 'T1005', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science and Technology', group: 'FLABS', department: 'LCS', scope: 'DEPARTMENT_ONLY' }
  ];

  // ─────────────────────────────────────────────────────────────────────────────
  // 17 E&T HOD PROFILES
  // ─────────────────────────────────────────────────────────────────────────────
  var ENT_HOD_USERS = [
    { id: 'hod_ent_cse', name: 'Dr. Raja K', employeeId: 'HOD_ET_CSE', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'CSE', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_mech', name: 'Dr. T. Mothilal', employeeId: 'HOD_ET_MECH', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'MECH', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_civil', name: 'Dr. R. Divahar', employeeId: 'HOD_ET_CIVIL', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'CIVIL', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_eee', name: 'Dr. K. N. Srinivas', employeeId: 'HOD_ET_EEE', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'EEE', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_ece', name: 'Dr. Rajasekaran S', employeeId: 'HOD_ET_ECE', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'ECE', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_cse_gt', name: 'Dr. Balika J. Chelliah', employeeId: 'HOD_ET_CSE_GT', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'CSE-GT', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_iot_csbs', name: 'Dr. UshaRubi', employeeId: 'HOD_ET_IOT', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'IOT&CSBS', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_cse_cs', name: 'Dr. Shiny Duela J', employeeId: 'HOD_ET_CSE_CS', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'CSE-CS', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_bda_cc', name: 'Dr. A. Umamageswari', employeeId: 'HOD_ET_BDA', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'BDA&CC', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_aiml', name: 'Dr. Sankarram', employeeId: 'HOD_ET_AIML', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'AIML & AI', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_it', name: 'Dr. Rajeswari Mukesh', employeeId: 'HOD_ET_IT', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'IT', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_bme', name: 'Dr. Ushus S. Kumar', employeeId: 'HOD_ET_BME', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'BME', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_biotech', name: 'Dr. R. V. Hemavathy', employeeId: 'HOD_ET_BIOTECH', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'BIOTECH', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_maths', name: 'Dr. Srinivasan', employeeId: 'HOD_ET_MATHS', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'MATHS', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_phy', name: 'Dr. Balamurugan N', employeeId: 'HOD_ET_PHY', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'PHY', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_chem', name: 'Dr. Helen P. Kavitha', employeeId: 'HOD_ET_CHEM', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'CHEM', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_ent_efl', name: 'Dr. K. G. Naga Radhika', employeeId: 'HOD_ET_EFL', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'E&T', department: 'EFL', scope: 'DEPARTMENT_ONLY' }
  ];

  var BARCH_HOD_USERS = [
    { id: 'hod_barch', name: 'Dr. B.Arch HOD', employeeId: 'BARCHHOD001', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'B.Arch', department: 'Architecture', scope: 'DEPARTMENT_ONLY' }
  ];

  // ─────────────────────────────────────────────────────────────────────────────
  // MANAGEMENT PROFILES
  // ─────────────────────────────────────────────────────────────────────────────
  var MOCK_MANAGEMENT_USERS = [
    { id: 'dean_mgmt', name: 'Dr. Management Dean', employeeId: 'MGMTDEAN001', password: '123456', role: 'dean', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'Management', department: null, scope: 'GROUP_ALL_DEPARTMENTS' },
    { id: 'rd_mgmt', name: 'Dr. Management R&D Coordinator', employeeId: 'MGNTRD001', password: '123456', role: 'rd_coordinator', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'Management', department: null, scope: 'GROUP_ALL_DEPARTMENTS' },
    { id: 'hod_bba', name: 'Dr. T. Rekha Kiran Kumar', employeeId: 'BBAHOD001', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'Management', department: 'BBA', scope: 'DEPARTMENT_ONLY' },
    { id: 'hod_mba', name: 'Dr. R. Arulmoli', employeeId: 'MBAHOD001', password: '123456', role: 'hod', campus: 'SRM Ramapuram', college: 'SRM Institute of Science & Technology', group: 'Management', department: 'MBA', scope: 'DEPARTMENT_ONLY' }
  ];

  // ─────────────────────────────────────────────────────────────────────────────
  // COMPLETE DEMO USER REGISTRY
  // ─────────────────────────────────────────────────────────────────────────────
  var DEMO_USERS = [
    // ── CHAIRMAN ──────────────────────────────────────────────────────────────
    {
      id: 'user_chairman',
      name: 'Chairman',
      employeeId: 'CHAIRMAN001',
      password: '123456',
      role: 'chairman',
      campus: null,
      college: null,
      group: null,
      department: null,
      scope: 'ALL'
    },

    // ── R&D COORDINATORS ──────────────────────────────────────────────────────
    {
      id: 'rd_flabs',
      name: 'FLABS R&D Coordinator',
      employeeId: 'RD_FLABS_001',
      password: '123456',
      role: 'rd_coordinator',
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: 'FLABS',
      department: null,
      scope: 'GROUP_ALL_DEPARTMENTS'
    },
    {
      id: 'rd_ent',
      name: 'R&D Coordinator - E&T',
      employeeId: 'RND_ET001',
      password: '123456',
      role: 'rd_coordinator',
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: 'E&T',
      department: null,
      scope: 'GROUP_ALL_DEPARTMENTS'
    },
    {
      id: 'rd_barch',
      name: 'B.Arch R&D Coordinator',
      employeeId: 'RD_BARCH_001',
      password: '123456',
      role: 'rd_coordinator',
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: 'B.Arch',
      department: null,
      scope: 'GROUP_ALL_DEPARTMENTS'
    },
    MOCK_MANAGEMENT_USERS[1],

    // ── DEANS ─────────────────────────────────────────────────────────────────
    {
      id: 'dean_flabs',
      name: 'FLABS Dean',
      employeeId: 'DEAN_FLABS_001',
      password: '123456',
      role: 'dean',
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: 'FLABS',
      department: null,
      scope: 'GROUP_ALL_DEPARTMENTS'
    },
    {
      id: 'dean_ent',
      name: 'Dean - E&T',
      employeeId: 'DEAN_ET001',
      password: '123456',
      role: 'dean',
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: 'E&T',
      department: null,
      scope: 'GROUP_ALL_DEPARTMENTS'
    },
    {
      id: 'dean_barch',
      name: 'B.Arch Dean',
      employeeId: 'DEAN_BARCH_001',
      password: '123456',
      role: 'dean',
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: 'B.Arch',
      department: null,
      scope: 'GROUP_ALL_DEPARTMENTS'
    },
    MOCK_MANAGEMENT_USERS[0]
  ];

  // ─────────────────────────────────────────────────────────────────────────────
  // SCHOLAR MONTHLY REPORT MODULE USERS (SUPERVISORS, SCHOLARS, DEPUTY DEAN)
  // ─────────────────────────────────────────────────────────────────────────────
  var SCHOLAR_MODULE_USERS = [
    {
        "id": "deputy_dean_flabs",
        "name": "Dr. Deputy Dean (FLABS)",
        "employeeId": "DDFLABS01",
        "password": "123456",
        "role": "deputy_dean",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": null,
        "scope": "GROUP_ALL_DEPARTMENTS"
    },
    {
        "id": "deputy_dean_ent",
        "name": "Dr. Deputy Dean (E&T)",
        "employeeId": "DDENT01",
        "password": "123456",
        "role": "deputy_dean",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": null,
        "scope": "GROUP_ALL_DEPARTMENTS"
    },
    {
        "id": "deputy_dean_mgmt",
        "name": "Dr. Deputy Dean (Management)",
        "employeeId": "DDMGMT01",
        "password": "123456",
        "role": "deputy_dean",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "Management",
        "department": null,
        "scope": "GROUP_ALL_DEPARTMENTS"
    },
    {
        "id": "deputy_dean_arch",
        "name": "Dr. Deputy Dean (Architecture)",
        "employeeId": "DDARCH01",
        "password": "123456",
        "role": "deputy_dean",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "B.Arch",
        "department": null,
        "scope": "GROUP_ALL_DEPARTMENTS"
    },
    {
        "id": "sup_1",
        "name": "Dr. USHUS JAYESH",
        "employeeId": "T1035",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biomedical Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_2",
        "name": "Dr. Manibalan P",
        "employeeId": "TET005",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_3",
        "name": "Dr. Senthilselvi A",
        "employeeId": "T934",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_4",
        "name": "Dr. LATHA M",
        "employeeId": "TET036",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_5",
        "name": "Dr. UMAMAGESWARI A",
        "employeeId": "T1069",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_6",
        "name": "Dr. RAJA K",
        "employeeId": "T981",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_7",
        "name": "Dr. Subashka Ramesh .S.S",
        "employeeId": "T731",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_8",
        "name": "Dr. Balika J Chelliah",
        "employeeId": "T010",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_9",
        "name": "Dr. Suresh S",
        "employeeId": "T1028",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_10",
        "name": "Dr. Antony Vigil M S",
        "employeeId": "T248",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_11",
        "name": "Dr. Megala V",
        "employeeId": "T883",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_12",
        "name": "Dr. RAMYA G",
        "employeeId": "T297",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_13",
        "name": "Dr. RUBIN BOSE S",
        "employeeId": "TET031",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_14",
        "name": "Dr. PARTHASARATHY S",
        "employeeId": "T242",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_15",
        "name": "Dr.GURUSAMY A",
        "employeeId": "TET321",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_16",
        "name": "Dr. Sujatha N",
        "employeeId": "T071",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_17",
        "name": "Dr. SRINIVASAN R",
        "employeeId": "T379",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_18",
        "name": "Dr. VIGNESHWARAN S",
        "employeeId": "TET074",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_19",
        "name": "Dr. SARAVANAN M",
        "employeeId": "T119",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_20",
        "name": "Dr. Sanju Rani",
        "employeeId": "T999",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_21",
        "name": "Dr. JAYALAKSHMI V",
        "employeeId": "T238",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_22",
        "name": "Dr. BEENA T",
        "employeeId": "T011",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_23",
        "name": "Dr. SENTHIL A",
        "employeeId": "T239",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_24",
        "name": "Dr. ABIRAMI C",
        "employeeId": "TET124",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-English ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_25",
        "name": "Dr. Dhanalakshmi S",
        "employeeId": "T090",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_26",
        "name": "Dr. HELEN P. KAVITHA",
        "employeeId": "EMP_SUP_27",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "full time scholar",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_27",
        "name": "Dr. K. Sujatha",
        "employeeId": "EMP_SUP_28",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_28",
        "name": "Dr. J. Sutha",
        "employeeId": "EMP_SUP_29",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_29",
        "name": "Dr. R. Regin",
        "employeeId": "EMP_SUP_30",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_30",
        "name": "Dr. A. Usha Ruby",
        "employeeId": "EMP_SUP_31",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_31",
        "name": "Dr. P. Santhosh Kumar",
        "employeeId": "EMP_SUP_32",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_32",
        "name": "Dr. B. Dwarakanath",
        "employeeId": "EMP_SUP_33",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_33",
        "name": "Dr. V. Gowri",
        "employeeId": "EMP_SUP_34",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_34",
        "name": "Dr. D. Deva Hema",
        "employeeId": "EMP_SUP_35",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_35",
        "name": "Dr. G. Deena",
        "employeeId": "EMP_SUP_36",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_36",
        "name": "Dr. M. S. Minu",
        "employeeId": "EMP_SUP_37",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_37",
        "name": "Dr. V. Jayalakshmi",
        "employeeId": "EMP_SUP_38",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Physics",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_38",
        "name": "Dr.A.Senthil",
        "employeeId": "EMP_SUP_39",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Physics",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_39",
        "name": "Dr. S. Sangeetha",
        "employeeId": "EMP_SUP_40",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_40",
        "name": "Dr. T. Yogashanthi",
        "employeeId": "EMP_SUP_41",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_41",
        "name": "Dr. R. Vijayalakshmi",
        "employeeId": "EMP_SUP_42",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_42",
        "name": "Dr. S. Dhanalakshmi",
        "employeeId": "EMP_SUP_43",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_43",
        "name": "Dr. Pragya Pandey",
        "employeeId": "EMP_SUP_44",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_44",
        "name": "Dr. K.Hema",
        "employeeId": "EMP_SUP_45",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Chemistry",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_45",
        "name": "Dr. T. V. Rajendran",
        "employeeId": "EMP_SUP_46",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Chemistry",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_46",
        "name": "Dr. D. Banupriya",
        "employeeId": "EMP_SUP_47",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Biotechnology",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_47",
        "name": "Dr. R. Shalini",
        "employeeId": "EMP_SUP_48",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of English and Other Foreign Languages",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_48",
        "name": "Dr. Rubin Bose",
        "employeeId": "EMP_SUP_49",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_49",
        "name": "Dr. M. Saravanan",
        "employeeId": "EMP_SUP_50",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_50",
        "name": "Dr A. Mohan Babu",
        "employeeId": "EMP_SUP_51",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_51",
        "name": "Dr. Ramani",
        "employeeId": "EMP_SUP_52",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_52",
        "name": "Dr. Lathamanju",
        "employeeId": "EMP_SUP_53",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_53",
        "name": "Dr. SARANYA R",
        "employeeId": "TET077",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_54",
        "name": "Dr. Minu M S",
        "employeeId": "T672",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_55",
        "name": "Dr. USHA RUBY A",
        "employeeId": "TET249",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_56",
        "name": "Dr. TAMILSELVI T",
        "employeeId": "TET168",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_57",
        "name": "Dr. SARAVANAN C",
        "employeeId": "TET094",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_58",
        "name": "Dr. SHARMILA P",
        "employeeId": "TET257",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_59",
        "name": "Dr.SUDHARSAN J B",
        "employeeId": "TET328",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_60",
        "name": "Dr. SHALINI A",
        "employeeId": "TET240",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_61",
        "name": "Dr.ARCHANA H",
        "employeeId": "TET292",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_62",
        "name": "Dr. MADHURIMA JOARDAR",
        "employeeId": "TET271",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_63",
        "name": "Dr.HEMAVATHY R V",
        "employeeId": "TET404",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_64",
        "name": "Dr. Helen P Kavitha",
        "employeeId": "T020",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_65",
        "name": "Dr. Anand Babu Christus A",
        "employeeId": "T139",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_66",
        "name": "Dr. Ushanandhini G",
        "employeeId": "T1039",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_67",
        "name": "Dr. Senthil B",
        "employeeId": "T986",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_68",
        "name": "Dr. T.V. Rajendran",
        "employeeId": "T730",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_69",
        "name": "Dr.KOTTEESWARAN S",
        "employeeId": "TET381",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_70",
        "name": "Dr.DIVAHAR R",
        "employeeId": "TET425",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_71",
        "name": "Dr. SUDHAN M B",
        "employeeId": "TET149",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_72",
        "name": "Dr. RANI R M",
        "employeeId": "T112",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_73",
        "name": "Dr. SATHYA PRIYA S",
        "employeeId": "TET150",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_74",
        "name": "Dr.Rama Chaithanya Tanguturi",
        "employeeId": "TET364",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_75",
        "name": "Dr. Sabitha P",
        "employeeId": "T490",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_76",
        "name": "Dr.SARAVANAN S",
        "employeeId": "TET371",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_77",
        "name": "SITAARAMAN S R",
        "employeeId": "TET197",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_78",
        "name": "Dr.SREE RATHNALAKSHMI N V S",
        "employeeId": "TET346",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_79",
        "name": "Dr. GOPI K",
        "employeeId": "TET202",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_80",
        "name": "SARASWATHY M",
        "employeeId": "TET178",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_81",
        "name": "Dr.BALA SAMUVEL J",
        "employeeId": "TET294",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_82",
        "name": "Dr. THARMARAJ R",
        "employeeId": "TET121",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_83",
        "name": "Dr. RAMESH M",
        "employeeId": "TET152",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_84",
        "name": "Dr.LOGANATHAN P",
        "employeeId": "TET379",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_85",
        "name": "Dr.BABY SUGANTHI A R",
        "employeeId": "TET325",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_86",
        "name": "Dr.BALAMURUGAN N",
        "employeeId": "TET347",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_87",
        "name": "Dr. J. Dhilipan",
        "employeeId": "EMP_SUP_88",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_88",
        "name": "Dr S Uma Shankari",
        "employeeId": "EMP_SUP_89",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Applications",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_89",
        "name": "Dr.T.S.Suganya",
        "employeeId": "EMP_SUP_90",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Applications",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_90",
        "name": "Dr. R. Renuga Devi",
        "employeeId": "EMP_SUP_91",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_91",
        "name": "Dr.Ramyadevi",
        "employeeId": "EMP_SUP_92",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_92",
        "name": "Dr.K.Sutha",
        "employeeId": "EMP_SUP_93",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_93",
        "name": "Dr.J.Jebamalar Tamilselvi",
        "employeeId": "EMP_SUP_94",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "CYBER",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_94",
        "name": "Dr. S. Subbaiah",
        "employeeId": "EMP_SUP_95",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "AI & ML",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_95",
        "name": "Dr.S.Sindu Devi",
        "employeeId": "EMP_SUP_96",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_96",
        "name": "Dr. C. Sahila",
        "employeeId": "EMP_SUP_97",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_97",
        "name": "Dr. V. Deepa",
        "employeeId": "EMP_SUP_98",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (A&F)",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_98",
        "name": "Dr.S.Lakshmi",
        "employeeId": "EMP_SUP_99",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_99",
        "name": "Dr.V.Prabakaran",
        "employeeId": "EMP_SUP_100",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_100",
        "name": "Dr. T Sri Devi",
        "employeeId": "EMP_SUP_101",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "EFL",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_101",
        "name": "Dr. S. Umarani",
        "employeeId": "EMP_SUP_102",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_102",
        "name": "Dr. V. Pavithra",
        "employeeId": "EMP_SUP_103",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_103",
        "name": "Dr. E. Srimathi",
        "employeeId": "EMP_SUP_104",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_104",
        "name": "Dr. S. Saradha",
        "employeeId": "EMP_SUP_105",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_105",
        "name": "Dr. Y. Angeline Christobel",
        "employeeId": "EMP_SUP_106",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_106",
        "name": "Dr. G. Sathishkumar",
        "employeeId": "EMP_SUP_107",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_107",
        "name": "Dr. M. Kamaraj",
        "employeeId": "EMP_SUP_108",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_108",
        "name": "Dr.S. Suresh",
        "employeeId": "EMP_SUP_109",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_109",
        "name": "Dr. R. Vinoth Kumar",
        "employeeId": "EMP_SUP_110",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_110",
        "name": "Dr. G. Priya",
        "employeeId": "EMP_SUP_111",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_111",
        "name": "Dr. G. Rajendran",
        "employeeId": "EMP_SUP_112",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_112",
        "name": "Dr. T. V. Ambuli",
        "employeeId": "EMP_SUP_113",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_113",
        "name": "Dr.J.Srinivasan",
        "employeeId": "EMP_SUP_114",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_114",
        "name": "Dr. J. Sabitha",
        "employeeId": "EMP_SUP_115",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Commerce",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_115",
        "name": "Dr.J.Sathish Kumar",
        "employeeId": "EMP_SUP_116",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_116",
        "name": "Dr. K. Ramesh (Relieved)/ Dr. J. Salomi Backia Jothi",
        "employeeId": "EMP_SUP_117",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Commerce",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_117",
        "name": "Dr. K.Gunasekaran",
        "employeeId": "EMP_SUP_118",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift2",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_118",
        "name": "Dr.K.Srinivasan",
        "employeeId": "EMP_SUP_119",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (PA & ISM)",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_119",
        "name": "Dr. A. Kavitha Rani(Relieved)",
        "employeeId": "EMP_SUP_120",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Tamil",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_120",
        "name": "Dr. V. Nalini",
        "employeeId": "EMP_SUP_121",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Tamil",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_121",
        "name": "Dr. P. Santhi",
        "employeeId": "EMP_SUP_122",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Tamil",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_122",
        "name": "Dr. Agusthiyar R",
        "employeeId": "EMP_SUP_123",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_123",
        "name": "Dr.D. Kanchana",
        "employeeId": "EMP_SUP_124",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_124",
        "name": "Dr. N. Krishnamoorthy",
        "employeeId": "EMP_SUP_125",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_125",
        "name": "Dr. Meenakshi S",
        "employeeId": "EMP_SUP_126",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_126",
        "name": "Dr. Pughazendi N",
        "employeeId": "EMP_SUP_127",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Cyber Security",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_127",
        "name": "Dr. Anline Rejula M",
        "employeeId": "EMP_SUP_128",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "B.Sc Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_128",
        "name": "Dr. N. Vijayalakshmi",
        "employeeId": "EMP_SUP_129",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_129",
        "name": "Dr. S. Karthiga",
        "employeeId": "EMP_SUP_130",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_130",
        "name": "Dr. S. Kanimozhi Suguna",
        "employeeId": "EMP_SUP_131",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_131",
        "name": "Dr.G. Savitha",
        "employeeId": "EMP_SUP_132",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Cyber Security",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_132",
        "name": "Dr. K. Punitha",
        "employeeId": "EMP_SUP_133",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_133",
        "name": "Dr. Rani T",
        "employeeId": "EMP_SUP_134",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_134",
        "name": "Dr. V. Bhanu Rekha",
        "employeeId": "EMP_SUP_135",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_135",
        "name": "Dr. K. Kavitha",
        "employeeId": "EMP_SUP_136",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Tamil",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sup_136",
        "name": "Dr.P.Padmavathi",
        "employeeId": "EMP_SUP_137",
        "password": "123456",
        "role": "supervisor",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Tamil",
        "scope": "SUPERVISOR_ONLY"
    },
    {
        "id": "sch_1",
        "name": "A ANBARASI",
        "employeeId": "EMP_SCH_2",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biomedical Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_2",
        "name": "KUMARESAN P",
        "employeeId": "EMP_SCH_3",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_3",
        "name": "LAKSHMI PRIYA V",
        "employeeId": "EMP_SCH_4",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_4",
        "name": "BANU G B",
        "employeeId": "EMP_SCH_5",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_5",
        "name": "FARITHA BEGUM M",
        "employeeId": "EMP_SCH_6",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_6",
        "name": "PARTHASARATHI S",
        "employeeId": "EMP_SCH_7",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_7",
        "name": "VAISHNAVI R",
        "employeeId": "EMP_SCH_8",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_8",
        "name": "B HARINI",
        "employeeId": "EMP_SCH_9",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_9",
        "name": "S CHANDRAKALA",
        "employeeId": "EMP_SCH_10",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_10",
        "name": "R GANESHMURTHI",
        "employeeId": "EMP_SCH_11",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_11",
        "name": "KAVITHA G",
        "employeeId": "EMP_SCH_12",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_12",
        "name": "SHIVA C",
        "employeeId": "EMP_SCH_13",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_13",
        "name": "PANDI PRABAKARAN R",
        "employeeId": "EMP_SCH_14",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_14",
        "name": "LAVANYA M",
        "employeeId": "EMP_SCH_15",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_15",
        "name": "NANDHAKUMAR M",
        "employeeId": "EMP_SCH_16",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_16",
        "name": "KAVITHA K",
        "employeeId": "EMP_SCH_17",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_17",
        "name": "DEVIPRIYADARSHINI D",
        "employeeId": "EMP_SCH_18",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_18",
        "name": "KAMARAJ K S",
        "employeeId": "EMP_SCH_19",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_19",
        "name": "S NIRMAL VEENA",
        "employeeId": "EMP_SCH_20",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_20",
        "name": "S MURUGANANDHAM",
        "employeeId": "EMP_SCH_21",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_21",
        "name": "KEERTHANA M",
        "employeeId": "EMP_SCH_22",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_22",
        "name": "SHINIDEVATHARSHENI J",
        "employeeId": "EMP_SCH_23",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_23",
        "name": "UDITH NARAYAN K S",
        "employeeId": "EMP_SCH_24",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_24",
        "name": "SHARMILA. M",
        "employeeId": "EMP_SCH_25",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_25",
        "name": "KAMALI R",
        "employeeId": "EMP_SCH_26",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_26",
        "name": "SOMU S",
        "employeeId": "EMP_SCH_27",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-English ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_27",
        "name": "LISA RANI ALEX",
        "employeeId": "EMP_SCH_28",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_28",
        "name": "JEOTTHSNA. R",
        "employeeId": "EMP_SCH_29",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "full time scholar",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_29",
        "name": "MOHANKUMAR S",
        "employeeId": "EMP_SCH_30",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "part time",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_30",
        "name": "MADHUMITHA R",
        "employeeId": "EMP_SCH_31",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_31",
        "name": "SAILISH FREDISHA G",
        "employeeId": "EMP_SCH_32",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_32",
        "name": "NOBLE LOURDHU RAJ S R",
        "employeeId": "EMP_SCH_33",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_33",
        "name": "BANUPRIYA B K",
        "employeeId": "EMP_SCH_34",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_34",
        "name": "GANESHAN K",
        "employeeId": "EMP_SCH_35",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_35",
        "name": "RAM TANDAN",
        "employeeId": "EMP_SCH_36",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_36",
        "name": "NISHA A M",
        "employeeId": "EMP_SCH_37",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_37",
        "name": "CHIDAMBARANATHAN D",
        "employeeId": "EMP_SCH_38",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_38",
        "name": "AISHWARYA K P",
        "employeeId": "EMP_SCH_39",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_39",
        "name": "SHARMILA N",
        "employeeId": "EMP_SCH_40",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_40",
        "name": "SOWMIYA SREE C",
        "employeeId": "EMP_SCH_41",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of CSE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_41",
        "name": "SWETHA N",
        "employeeId": "EMP_SCH_42",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Physics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_42",
        "name": "JOHNTY RODES",
        "employeeId": "EMP_SCH_43",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Physics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_43",
        "name": "MENAKA G",
        "employeeId": "EMP_SCH_44",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_44",
        "name": "JAYA S P",
        "employeeId": "EMP_SCH_45",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_45",
        "name": "SHERLY N R",
        "employeeId": "EMP_SCH_46",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_46",
        "name": "MYTHILI V",
        "employeeId": "EMP_SCH_47",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_47",
        "name": "UMA MAGESHWARI N",
        "employeeId": "EMP_SCH_48",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Maths",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_48",
        "name": "YUVASRI K",
        "employeeId": "EMP_SCH_49",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Chemistry",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_49",
        "name": "SANJAY N",
        "employeeId": "EMP_SCH_50",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Chemistry",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_50",
        "name": "VITHYASREE",
        "employeeId": "EMP_SCH_51",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_51",
        "name": "CHERRYL MALAR C",
        "employeeId": "EMP_SCH_52",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of English and Other Foreign Languages",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_52",
        "name": "VIJAYA MALATHI G",
        "employeeId": "EMP_SCH_53",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of English and Other Foreign Languages",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_53",
        "name": "REJIBHA R",
        "employeeId": "EMP_SCH_54",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_54",
        "name": "JOSHWIN DARINGTON M",
        "employeeId": "EMP_SCH_55",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_55",
        "name": "ANDREWSVIMAL HA",
        "employeeId": "EMP_SCH_56",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_56",
        "name": "SHAMINI CS",
        "employeeId": "EMP_SCH_57",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_57",
        "name": "PANGOLLA SRAVANI",
        "employeeId": "EMP_SCH_58",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Department of ECE",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_58",
        "name": "ANISHA N",
        "employeeId": "EMP_SCH_59",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biomedical Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_59",
        "name": "AKSHAYA K",
        "employeeId": "EMP_SCH_60",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_60",
        "name": "SIVAKUMAR K",
        "employeeId": "EMP_SCH_61",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_61",
        "name": "ARTHI A",
        "employeeId": "EMP_SCH_62",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_62",
        "name": "LOGESSWARI S",
        "employeeId": "EMP_SCH_63",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_63",
        "name": "MUTHULAKSHMI P",
        "employeeId": "EMP_SCH_64",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_64",
        "name": "BALAJI K",
        "employeeId": "EMP_SCH_65",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_65",
        "name": "KUMARASUNDARI V",
        "employeeId": "EMP_SCH_66",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_66",
        "name": "SOFIA T D",
        "employeeId": "EMP_SCH_67",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_67",
        "name": "MALARAVAN T",
        "employeeId": "EMP_SCH_68",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_68",
        "name": "RAMACHANDIRA V",
        "employeeId": "EMP_SCH_69",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_69",
        "name": "GAYATHRI T G",
        "employeeId": "EMP_SCH_70",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_70",
        "name": "VICHITRA M",
        "employeeId": "EMP_SCH_71",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_71",
        "name": "MONISHA T",
        "employeeId": "EMP_SCH_72",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Biotechnology ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_72",
        "name": "S GOKUL",
        "employeeId": "EMP_SCH_73",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_73",
        "name": "DIVYABHARATHI J",
        "employeeId": "EMP_SCH_74",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_74",
        "name": "KAVIPRIYA R",
        "employeeId": "EMP_SCH_75",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_75",
        "name": "SHARMILA R",
        "employeeId": "EMP_SCH_76",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_76",
        "name": "MOUNA N",
        "employeeId": "EMP_SCH_77",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Chemistry ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_77",
        "name": "SUHAS NAIR S",
        "employeeId": "EMP_SCH_78",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_78",
        "name": "G AVINASH",
        "employeeId": "EMP_SCH_79",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_79",
        "name": "M DILEEBAN",
        "employeeId": "EMP_SCH_80",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_80",
        "name": "ANUSHA VIDYASAGAR",
        "employeeId": "EMP_SCH_81",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_81",
        "name": "M DIVYA",
        "employeeId": "EMP_SCH_82",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Civil Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_82",
        "name": "VAIRAMUTHU M",
        "employeeId": "EMP_SCH_83",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_83",
        "name": "M MANIMEGALAI",
        "employeeId": "EMP_SCH_84",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_84",
        "name": "NAVEEN KUMAR YAMARTHI",
        "employeeId": "EMP_SCH_85",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_85",
        "name": "BHUVANESH MOHANKUMAR",
        "employeeId": "EMP_SCH_86",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_86",
        "name": "VIDHYA K",
        "employeeId": "EMP_SCH_87",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_87",
        "name": "M KOKILA",
        "employeeId": "EMP_SCH_88",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_88",
        "name": "SHAJITH S",
        "employeeId": "EMP_SCH_89",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Computer Science and Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_89",
        "name": "VIJEESH V",
        "employeeId": "EMP_SCH_90",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_90",
        "name": "RAHUL P",
        "employeeId": "EMP_SCH_91",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electrical and Electronics Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_91",
        "name": "SIVA R",
        "employeeId": "EMP_SCH_92",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_92",
        "name": "RANI L",
        "employeeId": "EMP_SCH_93",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Electronics and Communication Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_93",
        "name": "KRITHIKA DHARSHINI R P",
        "employeeId": "EMP_SCH_94",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_94",
        "name": "KEZIA PREM",
        "employeeId": "EMP_SCH_95",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mathematics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_95",
        "name": "P SRINIVASAN",
        "employeeId": "EMP_SCH_96",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_96",
        "name": "BALASUBRAMANIAN K",
        "employeeId": "EMP_SCH_97",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_97",
        "name": "P V NANDHAKUMAR",
        "employeeId": "EMP_SCH_98",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Mechanical Engineering ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_98",
        "name": "NANDHA KUMAR P",
        "employeeId": "EMP_SCH_99",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_99",
        "name": "DATHY S P",
        "employeeId": "EMP_SCH_100",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_100",
        "name": "ARWIN MATHEW",
        "employeeId": "EMP_SCH_101",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "E&T",
        "department": "Ph.D.-Physics ",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_101",
        "name": "Pandi Meena K",
        "employeeId": "EMP_SCH_102",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_102",
        "name": "Mrs Rehna N",
        "employeeId": "EMP_SCH_103",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Applications",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_103",
        "name": "Mrs.Dharani S",
        "employeeId": "EMP_SCH_104",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Applications",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_104",
        "name": "Ummal Sariba Begum T",
        "employeeId": "EMP_SCH_105",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_105",
        "name": "S. Deepa",
        "employeeId": "EMP_SCH_106",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_106",
        "name": "K.Jeya Gowri",
        "employeeId": "EMP_SCH_107",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_107",
        "name": "Gitanjali Chadha",
        "employeeId": "EMP_SCH_108",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_108",
        "name": "B.Chithra",
        "employeeId": "EMP_SCH_109",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_109",
        "name": "Jeromy R",
        "employeeId": "EMP_SCH_110",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "CYBER",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_110",
        "name": "Indulekha K V",
        "employeeId": "EMP_SCH_111",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "AI & ML",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_111",
        "name": "A.Danya (E&T)",
        "employeeId": "EMP_SCH_112",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_112",
        "name": "Ms. Yamuna S",
        "employeeId": "EMP_SCH_113",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_113",
        "name": "Mrs. Nivetha A. R",
        "employeeId": "EMP_SCH_114",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_114",
        "name": "Divya R P",
        "employeeId": "EMP_SCH_115",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (A&F)",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_115",
        "name": "Anitha V",
        "employeeId": "EMP_SCH_116",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (A&F)",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_116",
        "name": "Ms. Sneha S",
        "employeeId": "EMP_SCH_117",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_117",
        "name": "Bharath (Ktr)",
        "employeeId": "EMP_SCH_118",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_118",
        "name": "Sheeba Chithra S Rajan",
        "employeeId": "EMP_SCH_119",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "EFL",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_119",
        "name": "Reshma G V",
        "employeeId": "EMP_SCH_120",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_120",
        "name": "Tinu Kumar R S",
        "employeeId": "EMP_SCH_121",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_121",
        "name": "Mahalakshmi R",
        "employeeId": "EMP_SCH_122",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_122",
        "name": "Ameen Sheriff R",
        "employeeId": "EMP_SCH_123",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_123",
        "name": "Vigneshwari T R S",
        "employeeId": "EMP_SCH_124",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_124",
        "name": "Aswini V",
        "employeeId": "EMP_SCH_125",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_125",
        "name": "Mohana Lakshmi",
        "employeeId": "EMP_SCH_126",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_126",
        "name": "Febila Dani D S",
        "employeeId": "EMP_SCH_127",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_127",
        "name": "Krishnalakshmi R",
        "employeeId": "EMP_SCH_128",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_128",
        "name": "Hemavathy M",
        "employeeId": "EMP_SCH_129",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_129",
        "name": "Geetha J",
        "employeeId": "EMP_SCH_130",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_130",
        "name": "Suganya D",
        "employeeId": "EMP_SCH_131",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_131",
        "name": "Archana S",
        "employeeId": "EMP_SCH_132",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_132",
        "name": "Deva Nishali D",
        "employeeId": "EMP_SCH_133",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_133",
        "name": "Vijayalakshmi S",
        "employeeId": "EMP_SCH_134",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_134",
        "name": "Hanni Rose N",
        "employeeId": "EMP_SCH_135",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_135",
        "name": "Swetha D",
        "employeeId": "EMP_SCH_136",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_136",
        "name": "Saravanan B",
        "employeeId": "EMP_SCH_137",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_137",
        "name": "Kavipriya S",
        "employeeId": "EMP_SCH_138",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_138",
        "name": "Priyadharshini R",
        "employeeId": "EMP_SCH_139",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_139",
        "name": "Reshma Hashmi R T",
        "employeeId": "EMP_SCH_140",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_140",
        "name": "Vidhiya R",
        "employeeId": "EMP_SCH_141",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "AI & ML",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_141",
        "name": "Gayathri B",
        "employeeId": "EMP_SCH_142",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "AI & ML",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_142",
        "name": "Murugan M",
        "employeeId": "EMP_SCH_143",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_143",
        "name": "Sandhiya M",
        "employeeId": "EMP_SCH_144",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_144",
        "name": "Chandru S",
        "employeeId": "EMP_SCH_145",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_145",
        "name": "Marathaka Rani S A",
        "employeeId": "EMP_SCH_146",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_146",
        "name": "Gowridevi V",
        "employeeId": "EMP_SCH_147",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_147",
        "name": "Deepika S",
        "employeeId": "EMP_SCH_148",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_148",
        "name": "Indhu S",
        "employeeId": "EMP_SCH_149",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_149",
        "name": "Barani Ethirajan",
        "employeeId": "EMP_SCH_150",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_150",
        "name": "Priya Y",
        "employeeId": "EMP_SCH_151",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_151",
        "name": "Ismail A",
        "employeeId": "EMP_SCH_152",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_152",
        "name": "Dharani N",
        "employeeId": "EMP_SCH_153",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_153",
        "name": "Manoj Kumar B",
        "employeeId": "EMP_SCH_154",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_154",
        "name": "Joshua Samuel G",
        "employeeId": "EMP_SCH_155",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_155",
        "name": "Adharsh G",
        "employeeId": "EMP_SCH_156",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_156",
        "name": "Srinivas N",
        "employeeId": "EMP_SCH_157",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Commerce",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_157",
        "name": "Rohit R",
        "employeeId": "EMP_SCH_158",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_158",
        "name": "Vigneshwaran N",
        "employeeId": "EMP_SCH_159",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_159",
        "name": "Matthews Arockiasamy",
        "employeeId": "EMP_SCH_160",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Commerce",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_160",
        "name": "Logesh M",
        "employeeId": "EMP_SCH_161",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift2",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_161",
        "name": "Venkatesan K",
        "employeeId": "EMP_SCH_162",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (PA & ISM)",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_162",
        "name": "Ponmani R",
        "employeeId": "EMP_SCH_163",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (PA & ISM)",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_163",
        "name": "Sindhuja Sivaji",
        "employeeId": "EMP_SCH_164",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_164",
        "name": "Arun Raj",
        "employeeId": "EMP_SCH_165",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_165",
        "name": "Jenifer J",
        "employeeId": "EMP_SCH_166",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_166",
        "name": "Mrs.Deivalakshmi",
        "employeeId": "EMP_SCH_167",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "EFL",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_167",
        "name": "Ms.Harivarshini Kannan",
        "employeeId": "EMP_SCH_168",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "EFL",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_168",
        "name": "Kowsalya S",
        "employeeId": "EMP_SCH_169",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Tamil",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_169",
        "name": "Divya Bharathi T",
        "employeeId": "EMP_SCH_170",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Tamil",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_170",
        "name": "Yogalakshmi T",
        "employeeId": "EMP_SCH_171",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Tamil",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_171",
        "name": "Parthiban C",
        "employeeId": "EMP_SCH_172",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_172",
        "name": "Radhika A",
        "employeeId": "EMP_SCH_173",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_173",
        "name": "Muthumahalakshmi S",
        "employeeId": "EMP_SCH_174",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_174",
        "name": "Annat Tina A",
        "employeeId": "EMP_SCH_175",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_175",
        "name": "Anusuya S",
        "employeeId": "EMP_SCH_176",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_176",
        "name": "Prabahar K",
        "employeeId": "EMP_SCH_177",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "MCA",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_177",
        "name": "Mownika S",
        "employeeId": "EMP_SCH_178",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Cyber Security",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_178",
        "name": "Susmitha A",
        "employeeId": "EMP_SCH_179",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "B.Sc Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_179",
        "name": "Nivetha G",
        "employeeId": "EMP_SCH_180",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "B.Sc Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_180",
        "name": "Mithun Meenakshi S",
        "employeeId": "EMP_SCH_181",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Data Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_181",
        "name": "Vasanthi M",
        "employeeId": "EMP_SCH_182",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_182",
        "name": "Yoganand",
        "employeeId": "EMP_SCH_183",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_183",
        "name": "Kannan Ramakrishnan",
        "employeeId": "EMP_SCH_184",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_184",
        "name": "Veeraalagan J",
        "employeeId": "EMP_SCH_185",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_185",
        "name": "Vijayalakshmi B",
        "employeeId": "EMP_SCH_186",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_186",
        "name": "Devipriya R",
        "employeeId": "EMP_SCH_187",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_187",
        "name": "Bavadharani R",
        "employeeId": "EMP_SCH_188",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_188",
        "name": "Sabareesan T",
        "employeeId": "EMP_SCH_189",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_189",
        "name": "Venish C",
        "employeeId": "EMP_SCH_190",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_190",
        "name": "Mahalakshmi D",
        "employeeId": "EMP_SCH_191",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_191",
        "name": "Kayalvizhi S",
        "employeeId": "EMP_SCH_192",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Computer Science",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_192",
        "name": "R Merlin Immacrat",
        "employeeId": "EMP_SCH_193",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Cyber Security",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_193",
        "name": "Sivaprakasam M",
        "employeeId": "EMP_SCH_194",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of Cyber Security",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_194",
        "name": "Lakshmipratha V",
        "employeeId": "EMP_SCH_195",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Dept of AI ML",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_195",
        "name": "Priyadharshini D",
        "employeeId": "EMP_SCH_196",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Dept of AI ML",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_196",
        "name": "Mohana Priya B",
        "employeeId": "EMP_SCH_197",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Mathematics",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_197",
        "name": "P Madhumitha",
        "employeeId": "EMP_SCH_198",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Biotechnology",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_198",
        "name": "Gayathri K",
        "employeeId": "EMP_SCH_199",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_199",
        "name": "Aysha Nazreen M",
        "employeeId": "EMP_SCH_200",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_200",
        "name": "Thisha G",
        "employeeId": "EMP_SCH_201",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_201",
        "name": "Sheena K",
        "employeeId": "EMP_SCH_202",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift1",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_202",
        "name": "0",
        "employeeId": "EMP_SCH_203",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce (Accounting &Finance)",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_203",
        "name": "Pranav M Kiran",
        "employeeId": "EMP_SCH_204",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_204",
        "name": "Aruna Shivani G V",
        "employeeId": "EMP_SCH_205",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_205",
        "name": "Vaishnavi D",
        "employeeId": "EMP_SCH_206",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Commerce Shift2",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_206",
        "name": "Sathya Narayanan",
        "employeeId": "EMP_SCH_207",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_207",
        "name": "Nivetha Kanmani",
        "employeeId": "EMP_SCH_208",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_208",
        "name": "Saranya N",
        "employeeId": "EMP_SCH_209",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Visual Communication",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_209",
        "name": "Haripriya B K",
        "employeeId": "EMP_SCH_210",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_210",
        "name": "Makesh S",
        "employeeId": "EMP_SCH_211",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Department of VISCOM",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_211",
        "name": "Poorna Janani K",
        "employeeId": "EMP_SCH_212",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Tamil",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_212",
        "name": "Akilesh A",
        "employeeId": "EMP_SCH_213",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Tamil",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_213",
        "name": "B Manoj Kumar",
        "employeeId": "EMP_SCH_214",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Tamil",
        "scope": "SELF_ONLY"
    },
    {
        "id": "sch_214",
        "name": "Athulya Murali",
        "employeeId": "EMP_SCH_215",
        "password": "123456",
        "role": "scholar",
        "campus": "SRM Ramapuram",
        "college": "SRM Institute of Science & Technology",
        "group": "FLABS",
        "department": "Tamil",
        "scope": "SELF_ONLY"
    }
];

  DEMO_USERS = DEMO_USERS.concat(FLABS_HOD_USERS, ENT_HOD_USERS, BARCH_HOD_USERS, [MOCK_MANAGEMENT_USERS[2], MOCK_MANAGEMENT_USERS[3]], SCHOLAR_MODULE_USERS);

  // ─────────────────────────────────────────────────────────────────────────────
  // SESSION HELPERS
  // ─────────────────────────────────────────────────────────────────────────────
  var SESSION_KEY = 'srm_rd_current_user';

  function getCurrentUser() {
    try {
      var raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) return JSON.parse(raw);
      // No active session — always return null so unauthenticated visitors are redirected to login.html
      return null;
    } catch (e) {
      return null;
    }
  }

  function setCurrentUser(user) {
    if (!user) {
      sessionStorage.removeItem(SESSION_KEY);
      return;
    }
    // Clear any stale scope selection so the new user always starts with their own scope
    sessionStorage.removeItem('srm_rd_selected_node_id');
    sessionStorage.removeItem('srm_rd_logged_out');
    var safeUser = Object.assign({}, user);
    delete safeUser.password;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  }

  function isAuthenticated() {
    return getCurrentUser() !== null;
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem('srm_rd_selected_node_id');
    sessionStorage.setItem('srm_rd_logged_out', '1');
    window.location.replace('/login.html');
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // AUTHENTICATION
  // ─────────────────────────────────────────────────────────────────────────────
  // --- Group-wise password map ---
  // Chairman: validated against stored password ('123456').
  // All other roles: validated against their institution group's shared password.
  var GROUP_PASSWORDS = {
    'FLABS':      'flabs123',
    'E&T':        'ent123',
    'Management': 'mgmt123',
    'B.Arch':     'barch123'
  };

  // Returns the expected password for a user:
  // - Chairman: their own stored password
  // - All others: their institution group's shared password
  function getExpectedPassword(user) {
    if (!user) return null;
    if (user.role === 'chairman') return user.password;
    return GROUP_PASSWORDS[user.group] || null;
  };

  function authenticate(identifier, password) {
    if (!identifier || !password) return null;
    var trimmedId = String(identifier).trim().toUpperCase();
    var user = DEMO_USERS.find(function (u) {
      var matchEmp = u.employeeId && u.employeeId.trim().toUpperCase() === trimmedId;
      var matchId = u.id && u.id.toUpperCase() === trimmedId;
      var matchName = u.name && u.name.toUpperCase() === trimmedId;
      return matchEmp || matchId || matchName;
    });

    if (!user) return null;

    // Validate against group-based password (Chairman exception preserved)
    var expected = getExpectedPassword(user);
    if (!expected || password !== expected) return null;

    var safeUser = Object.assign({}, user);
    delete safeUser.password;
    return safeUser;
  }

  function getUsersByRole(role) {
    return DEMO_USERS.filter(function (u) {
      return u.role === role;
    });
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // SCOPE HELPERS
  // ─────────────────────────────────────────────────────────────────────────────
  function canAccessGroup(user, groupKey) {
    if (!user) return false;
    if (user.scope === 'ALL') return true;
    if (user.scope === 'GROUP_ALL_DEPARTMENTS') {
      return user.group === groupKey;
    }
    if (user.scope === 'DEPARTMENT_ONLY') {
      return user.group === groupKey;
    }
    return false;
  }

  function canAccessDepartment(user, groupKey, departmentName) {
    if (!user) return false;
    if (user.scope === 'ALL') return true;
    if (user.scope === 'GROUP_ALL_DEPARTMENTS') {
      return user.group === groupKey;
    }
    if (user.scope === 'DEPARTMENT_ONLY') {
      return (user.group === groupKey || !groupKey) && user.department === departmentName;
    }
    return false;
  }

  function getScopeDescription(user) {
    if (!user) return 'Not Authenticated';
    switch (user.role) {
      case 'chairman':
        return 'Full Institutional Access (All Campuses & Colleges)';
      case 'dean':
        return 'Dean Scope: ' + (user.group || '') + ' — All Departments';
      case 'rd_coordinator':
        return 'R&D Scope: ' + (user.group || '') + ' — All Departments';
      case 'hod':
        return 'HOD Scope: ' + (user.department || '') + ' (' + (user.group || '') + ')';
      case 'supervisor':
        return 'Supervisor Scope: Assigned PhD Scholars Only (' + (user.department || '') + ')';
      case 'scholar':
        return 'Scholar Scope: PhD Monthly Reports & Fellowship Claims (' + (user.department || '') + ')';
      case 'deputy_dean':
        return 'Deputy Dean Scope: ' + (user.group || '') + ' — All Departments';
      default:
        return 'Standard User';
    }
  }

  function loginAsChairman() {
    var chairman = DEMO_USERS.find(function (u) {
      return u.role === 'chairman' || u.id === 'user_chairman';
    });
    if (chairman) {
      setCurrentUser(chairman);
      return getCurrentUser();
    }
    return null;
  }

  function checkUrlRoleAuth() {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.search) {
        var params = new URLSearchParams(window.location.search);
        var roleParam = params.get('role');
        if (roleParam && roleParam.toUpperCase() === 'CHAIRMAN') {
          return loginAsChairman();
        }
      }
    } catch (e) {
      console.error('Error in checkUrlRoleAuth:', e);
    }
    return null;
  }

  function _scopeForRole(role) {
    if (role === 'chairman' || role === 'super_admin') return 'ALL';
    if (role === 'dean' || role === 'deputy_dean' || role === 'rd_coordinator') return 'GROUP_ALL_DEPARTMENTS';
    if (role === 'hod' || role === 'supervisor' || role === 'scholar') return 'DEPARTMENT_ONLY';
    return 'DEPARTMENT_ONLY';
  }

  async function authenticateWithEmail(identifier, password, selectedGroup) {
    if (!identifier || !password) return { error: 'Please enter your email ID and password.' };
    if (password !== '123456') return { error: 'Invalid password. Please check your credentials.' };
    var client = global.supabaseClient;
    if (!client) return { error: 'Database connection not ready. Please refresh and try again.' };

    var cleanId = String(identifier).trim().toLowerCase();
    var res = await client
      .from('portal_users')
      .select('*, portal_user_roles(*)')
      .or('email.eq.' + cleanId + ',register_number.eq.' + cleanId.toUpperCase())
      .eq('is_active', true)
      .limit(1);

    if (res.error || !res.data || res.data.length === 0) {
      return { error: 'No active account found for "' + identifier.trim() + '".' };
    }

    var u = res.data[0];
    var roleRows = u.portal_user_roles || [];
    var isChairman = roleRows.some(function (r) { return r.role === 'chairman' || r.role === 'super_admin'; }) || u.institution_group === 'ALL';

    // Enforce selected institution group (Chairman can log in from any card)
    if (!isChairman && selectedGroup) {
      var normGroup = selectedGroup === 'SEAD' ? 'B.Arch' : selectedGroup;
      var matchesGroup = (u.institution_group === normGroup || u.institution_group === selectedGroup) ||
        roleRows.some(function (r) { return r.institution_group === normGroup || r.institution_group === selectedGroup; });
      if (!matchesGroup) {
        return { error: 'Access denied: this account belongs to ' + (u.institution_group || 'another faculty') + ', not ' + selectedGroup + '.' };
      }
    }

    var primaryRoleRow = roleRows.find(function (r) { return r.is_primary; }) || roleRows[0] || { role: 'supervisor', institution_group: u.institution_group, department: u.department };
    var activeRole = primaryRoleRow.role;
    var activeGroup = primaryRoleRow.institution_group || u.institution_group || 'ALL';
    if (activeGroup === 'SEAD') activeGroup = 'B.Arch';
    var activeDept = primaryRoleRow.department || u.department || null;

    var userObj = {
      id: u.id,
      userCode: u.user_code,
      name: u.full_name,
      email: u.email,
      employeeId: u.employee_id || u.register_number || u.user_code,
      registerNumber: u.register_number || null,
      role: activeRole,
      roles: roleRows.map(function (r) {
        return {
          role: r.role,
          group: r.institution_group === 'SEAD' ? 'B.Arch' : r.institution_group,
          department: r.department || null
        };
      }),
      campus: 'SRM Ramapuram',
      college: 'SRM Institute of Science and Technology',
      group: activeGroup,
      department: activeDept,
      scope: _scopeForRole(activeRole),
      supervisorRecordId: u.supervisor_record_id || null,
      scholarRecordId: u.scholar_record_id || null
    };
    return { user: userObj };
  }

  function switchRole(targetRole) {
    var user = getCurrentUser();
    if (!user || !user.roles) return null;
    var found = user.roles.find(function (r) { return r.role === targetRole; });
    if (!found) return null;
    user.role = found.role;
    user.group = found.group || user.group;
    user.department = found.department || user.department;
    user.scope = _scopeForRole(found.role);
    setCurrentUser(user);
    return user;
  }

  // ─── PUBLIC API ────────────────────────────────────────────────────────────
  global.SRM_AUTH = {
    DEMO_USERS:            DEMO_USERS,
    REAL_HOD_USERS:        FLABS_HOD_USERS,
    FLABS_HOD_USERS:       FLABS_HOD_USERS,
    ENT_HOD_USERS:         ENT_HOD_USERS,
    MOCK_MANAGEMENT_USERS: MOCK_MANAGEMENT_USERS,
    getCurrentUser:        getCurrentUser,
    setCurrentUser:        setCurrentUser,
    isAuthenticated:       isAuthenticated,
    logout:                logout,
    authenticate:          authenticate,
    authenticateWithEmail: authenticateWithEmail,
    switchRole:            switchRole,
    getUsersByRole:        getUsersByRole,
    canAccessGroup:        canAccessGroup,
    canAccessDepartment:   canAccessDepartment,
    getScopeDescription:   getScopeDescription,
    loginAsChairman:       loginAsChairman,
    checkUrlRoleAuth:      checkUrlRoleAuth
  };

}(window));
