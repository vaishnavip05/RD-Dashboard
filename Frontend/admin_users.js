(function (global) {
  'use strict';

  var ALL_ROLES = [
    { key: 'scholar', label: 'Scholar' },
    { key: 'supervisor', label: 'Research Supervisor' },
    { key: 'hod', label: 'HOD' },
    { key: 'rd_coordinator', label: 'R&D Coordinator' },
    { key: 'deputy_dean', label: 'Deputy Dean' },
    { key: 'dean', label: 'Dean' },
    { key: 'chairman', label: 'Chairman' },
    { key: 'super_admin', label: 'Super Admin' }
  ];

  var GROUPS = ['FLABS', 'E&T', 'Management', 'B.Arch', 'ALL'];
  var _users = [];
  var _supervisors = [];

  function E(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  async function fetchUsers() {
    var client = global.supabaseClient;
    if (!client) return [];
    var res = await client
      .from('portal_users')
      .select('*, portal_user_roles(*)')
      .order('full_name', { ascending: true });
    if (res.error) {
      alert('Failed to load users: ' + res.error.message);
      return [];
    }
    _users = res.data || [];
    var supRes = await client
      .from('research_supervisors')
      .select('id, supervisor_name, business_unit, department')
      .order('supervisor_name', { ascending: true });
    _supervisors = (!supRes.error && supRes.data) ? supRes.data : [];
    return _users;
  }

  function populateSupervisorDropdown(group, selectedName) {
    var sel = document.getElementById('adm-f-supervisor');
    if (!sel) return;
    var list = _supervisors.filter(function (s) {
      return !group || group === 'ALL' || s.business_unit === group;
    });
    sel.innerHTML = '<option value="">-- Select Supervisor --</option>' +
      list.map(function (s) {
        var lbl = s.supervisor_name + (s.department ? ' (' + s.department + ')' : '');
        var isSel = selectedName && s.supervisor_name === selectedName ? ' selected' : '';
        return '<option value="' + E(s.supervisor_name) + '"' + isSel + '>' + E(lbl) + '</option>';
      }).join('');
  }

  function toggleScholarFields() {
    var chk = document.querySelector('.adm-role-chk[value="scholar"]');
    var box = document.getElementById('adm-scholar-fields');
    if (box) box.style.display = (chk && chk.checked) ? 'block' : 'none';
  }

  function renderTable(filterText, filterGroup, filterRole) {
    var tbody = document.getElementById('adm-users-tbody');
    var countEl = document.getElementById('adm-users-count');
    if (!tbody) return;

    var q = (filterText || '').toLowerCase().trim();
    var filtered = _users.filter(function (u) {
      if (filterGroup && u.institution_group !== filterGroup) return false;
      var roles = (u.portal_user_roles || []).map(function (r) { return r.role; });
      if (filterRole && roles.indexOf(filterRole) === -1) return false;
      if (q) {
        var hay = [u.full_name, u.email, u.employee_id, u.register_number, u.department, u.user_code].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = 'Showing ' + filtered.length + ' of ' + _users.length + ' users';

    if (filtered.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="padding:24px;text-align:center;color:#64748b;">No matching users found.</td></tr>';
      return;
    }

    tbody.innerHTML = filtered.map(function (u) {
      var rolesHtml = (u.portal_user_roles || []).map(function (r) {
        return '<span style="display:inline-block;background:#eef2ff;color:#3730a3;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;margin:2px;">' + E(r.role) + '</span>';
      }).join('');
      var statusBadge = u.is_active
        ? '<span style="background:#dcfce7;color:#166534;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;">Active</span>'
        : '<span style="background:#fee2e2;color:#991b1b;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;">Inactive</span>';

      return '<tr style="border-bottom:1px solid #e2e8f0;">' +
        '<td style="padding:10px 12px;font-weight:600;color:#0f172a;">' + E(u.full_name) + '</td>' +
        '<td style="padding:10px 12px;color:#334155;">' + E(u.email || '—') + '</td>' +
        '<td style="padding:10px 12px;color:#475569;">' + E(u.employee_id || u.register_number || '—') + '</td>' +
        '<td style="padding:10px 12px;">' + E(u.institution_group) + '</td>' +
        '<td style="padding:10px 12px;color:#475569;">' + E(u.department || '—') + '</td>' +
        '<td style="padding:10px 12px;">' + (rolesHtml || '—') + '</td>' +
        '<td style="padding:10px 12px;white-space:nowrap;">' + statusBadge + ' ' +
          '<button class="adm-edit-btn" data-id="' + E(u.id) + '" style="margin-left:6px;padding:4px 10px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;cursor:pointer;font-size:12px;font-weight:600;">Edit</button> ' +
          '<button class="adm-del-btn" data-id="' + E(u.id) + '" style="padding:4px 10px;border:1px solid #fecaca;border-radius:6px;background:#fef2f2;color:#b91c1c;cursor:pointer;font-size:12px;font-weight:600;">Delete</button>' +
        '</td>' +
      '</tr>';
    }).join('');

    tbody.querySelectorAll('.adm-edit-btn').forEach(function (btn) {
      btn.onclick = function () {
        var u = _users.find(function (x) { return x.id === btn.dataset.id; });
        if (u) openUserModal(u);
      };
    });

    tbody.querySelectorAll('.adm-del-btn').forEach(function (btn) {
      btn.onclick = async function () {
        var u = _users.find(function (x) { return x.id === btn.dataset.id; });
        if (!u || !confirm('Delete user "' + u.full_name + '" (' + (u.email || u.register_number) + ')?')) return;
        var res = await global.supabaseClient.from('portal_users').delete().eq('id', u.id);
        if (res.error) { alert('Delete failed: ' + res.error.message); return; }
        await reloadAndRender();
      };
    });
  }

  function openUserModal(existingUser) {
    var modal = document.getElementById('adm-user-modal');
    if (!modal) return;
    var isEdit = !!existingUser;
    document.getElementById('adm-modal-title').textContent = isEdit ? 'Edit User & Roles' : 'Add New User';
    document.getElementById('adm-f-id').value = isEdit ? existingUser.id : '';
    document.getElementById('adm-f-name').value = isEdit ? (existingUser.full_name || '') : '';
    document.getElementById('adm-f-email').value = isEdit ? (existingUser.email || '') : '';
    document.getElementById('adm-f-emp').value = isEdit ? (existingUser.employee_id || existingUser.register_number || '') : '';
    document.getElementById('adm-f-group').value = isEdit ? (existingUser.institution_group || 'FLABS') : 'FLABS';
    document.getElementById('adm-f-dept').value = isEdit ? (existingUser.department || '') : '';
    document.getElementById('adm-f-active').checked = isEdit ? !!existingUser.is_active : true;

    var existingRoles = isEdit ? (existingUser.portal_user_roles || []).map(function (r) { return r.role; }) : [];
    document.querySelectorAll('.adm-role-chk').forEach(function (chk) {
      chk.checked = existingRoles.indexOf(chk.value) !== -1;
    });
    document.getElementById('adm-f-sch-rec-id').value = isEdit ? (existingUser.scholar_record_id || '') : '';
    populateSupervisorDropdown(document.getElementById('adm-f-group').value, '');
    toggleScholarFields();
    modal.style.display = 'flex';
  }

  async function saveUserModal(e) {
    e.preventDefault();
    var client = global.supabaseClient;
    var id = document.getElementById('adm-f-id').value;
    var name = document.getElementById('adm-f-name').value.trim();
    var email = document.getElementById('adm-f-email').value.trim().toLowerCase() || null;
    var empOrReg = document.getElementById('adm-f-emp').value.trim() || null;
    var group = document.getElementById('adm-f-group').value;
    var dept = document.getElementById('adm-f-dept').value.trim() || null;
    var isActive = document.getElementById('adm-f-active').checked;

    var selectedRoles = [];
    document.querySelectorAll('.adm-role-chk:checked').forEach(function (chk) {
      selectedRoles.push(chk.value);
    });
    if (selectedRoles.length === 0) {
      alert('Please select at least one role.');
      return;
    }

    var isScholarOnly = selectedRoles.length === 1 && selectedRoles[0] === 'scholar';
    var payload = {
      full_name: name,
      email: email,
      employee_id: isScholarOnly ? null : empOrReg,
      register_number: isScholarOnly ? empOrReg : null,
      institution_group: group,
      department: dept,
      is_active: isActive
    };

    var userId = id;
    var existingSchRecId = document.getElementById('adm-f-sch-rec-id').value || null;
    if (selectedRoles.indexOf('scholar') !== -1) {
      var supName = document.getElementById('adm-f-supervisor').value || null;
      var schMode = document.getElementById('adm-f-sch-mode').value || 'Full-time';
      var schYear = parseInt(document.getElementById('adm-f-sch-year').value, 10) || 2026;
      if (supName) {
        var schPayload = {
          business_unit: group === 'ALL' ? 'FLABS' : group,
          department: dept || '',
          year: schYear,
          register_number: empOrReg,
          scholar_name: name,
          supervisor_name: supName,
          year_of_enrollment: schYear,
          category: schMode,
          status: 'Ongoing'
        };
        if (existingSchRecId) {
          await client.from('research_scholars').update(schPayload).eq('id', existingSchRecId);
          payload.scholar_record_id = existingSchRecId;
        } else {
          var schIns = await client.from('research_scholars').insert([schPayload]).select();
          if (!schIns.error && schIns.data && schIns.data[0]) {
            payload.scholar_record_id = schIns.data[0].id;
          }
        }
      }
    }

    if (id) {
      var upd = await client.from('portal_users').update(payload).eq('id', id);
      if (upd.error) { alert('Update failed: ' + upd.error.message); return; }
      await client.from('portal_user_roles').delete().eq('user_id', id);
    } else {
      payload.user_code = 'U_' + Date.now();
      var ins = await client.from('portal_users').insert([payload]).select();
      if (ins.error) { alert('Insert failed: ' + ins.error.message); return; }
      userId = ins.data[0].id;
    }

    var roleRows = selectedRoles.map(function (r, idx) {
      return {
        user_id: userId,
        role: r,
        institution_group: group,
        department: dept || '',
        is_primary: idx === 0
      };
    });
    var rIns = await client.from('portal_user_roles').insert(roleRows);
    if (rIns.error) { alert('Role save failed: ' + rIns.error.message); return; }

    document.getElementById('adm-user-modal').style.display = 'none';
    await reloadAndRender();
  }

  async function reloadAndRender() {
    await fetchUsers();
    var q = (document.getElementById('adm-search') || {}).value || '';
    var g = (document.getElementById('adm-filter-group') || {}).value || '';
    var r = (document.getElementById('adm-filter-role') || {}).value || '';
    renderTable(q, g, r);
  }

  async function mount() {
    var appEl = document.getElementById('app');
    var titleEl = document.getElementById('page-title');
    if (titleEl) titleEl.textContent = 'Super Admin · User & Role Management';
    if (!appEl) return;

    appEl.innerHTML =
      '<div style="max-width:1280px;margin:0 auto;padding-bottom:40px;">' +
        '<div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:18px;background:#fff;padding:16px;border-radius:12px;border:1px solid #e2e8f0;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">' +
            '<input id="adm-search" type="text" placeholder="Search name, email, emp ID, dept..." style="padding:8px 12px;border:1px solid #cbd5e1;border-radius:8px;min-width:240px;font-size:13.5px;" />' +
            '<select id="adm-filter-group" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13.5px;">' +
              '<option value="">All Groups</option>' +
              GROUPS.map(function (g) { return '<option value="' + g + '">' + g + '</option>'; }).join('') +
            '</select>' +
            '<select id="adm-filter-role" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:13.5px;">' +
              '<option value="">All Roles</option>' +
              ALL_ROLES.map(function (r) { return '<option value="' + r.key + '">' + r.label + '</option>'; }).join('') +
            '</select>' +
            '<span id="adm-users-count" style="font-size:13px;color:#64748b;font-weight:600;">Loading...</span>' +
          '</div>' +
          '<button id="adm-add-btn" style="padding:9px 16px;background:#1e3a8a;color:#fff;border:none;border-radius:8px;font-weight:600;font-size:13.5px;cursor:pointer;">+ Add User</button>' +
        '</div>' +
        '<div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;overflow:auto;">' +
          '<table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">' +
            '<thead style="background:#f8fafc;border-bottom:1px solid #e2e8f0;color:#475569;">' +
              '<tr>' +
                '<th style="padding:12px;">Full Name</th>' +
                '<th style="padding:12px;">Email</th>' +
                '<th style="padding:12px;">Emp ID / Reg No</th>' +
                '<th style="padding:12px;">Group</th>' +
                '<th style="padding:12px;">Department</th>' +
                '<th style="padding:12px;">Roles</th>' +
                '<th style="padding:12px;">Actions</th>' +
              '</tr>' +
            '</thead>' +
            '<tbody id="adm-users-tbody"></tbody>' +
          '</table>' +
        '</div>' +
      '</div>' +
      '<div id="adm-user-modal" style="display:none;position:fixed;inset:0;background:rgba(15,23,42,0.5);z-index:9999;align-items:center;justify-content:center;padding:20px;">' +
        '<div style="background:#fff;border-radius:14px;max-width:520px;width:100%;padding:24px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">' +
          '<h2 id="adm-modal-title" style="font-size:18px;font-weight:700;margin-bottom:16px;">Add / Edit User</h2>' +
          '<form id="adm-user-form">' +
            '<input type="hidden" id="adm-f-id" />' +
            '<input type="hidden" id="adm-f-sch-rec-id" />' +
            '<div style="margin-bottom:12px;"><label style="display:block;font-size:12.5px;font-weight:600;margin-bottom:4px;">Full Name *</label><input id="adm-f-name" required style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;" /></div>' +
            '<div style="margin-bottom:12px;"><label style="display:block;font-size:12.5px;font-weight:600;margin-bottom:4px;">Official Email</label><input id="adm-f-email" type="email" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;" /></div>' +
            '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;">' +
              '<div><label style="display:block;font-size:12.5px;font-weight:600;margin-bottom:4px;">Employee ID / Reg No</label><input id="adm-f-emp" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;" /></div>' +
              '<div><label style="display:block;font-size:12.5px;font-weight:600;margin-bottom:4px;">Institution Group *</label><select id="adm-f-group" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;">' + GROUPS.map(function (g) { return '<option value="' + g + '">' + g + '</option>'; }).join('') + '</select></div>' +
            '</div>' +
            '<div style="margin-bottom:12px;"><label style="display:block;font-size:12.5px;font-weight:600;margin-bottom:4px;">Department</label><input id="adm-f-dept" style="width:100%;padding:8px 10px;border:1px solid #cbd5e1;border-radius:6px;" /></div>' +
            '<div style="margin-bottom:14px;"><label style="display:block;font-size:12.5px;font-weight:600;margin-bottom:6px;">Assigned Roles *</label><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">' +
              ALL_ROLES.map(function (r) {
                return '<label style="font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" class="adm-role-chk" value="' + r.key + '" /> ' + r.label + '</label>';
              }).join('') +
            '</div></div>' +
            '<div id="adm-scholar-fields" style="display:none;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px;margin-bottom:14px;">' +
              '<div style="font-size:12px;font-weight:700;color:#1e3a8a;margin-bottom:8px;text-transform:uppercase;">Scholar → Supervisor Mapping</div>' +
              '<div style="margin-bottom:10px;"><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Assigned Supervisor</label><select id="adm-f-supervisor" style="width:100%;padding:7px 10px;border:1px solid #cbd5e1;border-radius:6px;"></select></div>' +
              '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
                '<div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Mode</label><select id="adm-f-sch-mode" style="width:100%;padding:7px 10px;border:1px solid #cbd5e1;border-radius:6px;"><option value="Full-time">Full-time</option><option value="Part-time Internal">Part-time Internal</option><option value="Part-time External">Part-time External</option></select></div>' +
                '<div><label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Joining Year</label><input id="adm-f-sch-year" type="number" value="2026" style="width:100%;padding:7px 10px;border:1px solid #cbd5e1;border-radius:6px;" /></div>' +
              '</div>' +
            '</div>' +
            '<div style="margin-bottom:18px;"><label style="font-size:13px;display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" id="adm-f-active" checked /> Active Account</label></div>' +
            '<div style="display:flex;justify-content:flex-end;gap:10px;">' +
              '<button type="button" id="adm-cancel-btn" style="padding:8px 14px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer;font-weight:600;">Cancel</button>' +
              '<button type="submit" style="padding:8px 16px;border:none;border-radius:8px;background:#1e3a8a;color:#fff;cursor:pointer;font-weight:600;">Save Changes</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
      '</div>';

    document.getElementById('adm-add-btn').onclick = function () { openUserModal(null); };
    document.getElementById('adm-cancel-btn').onclick = function () { document.getElementById('adm-user-modal').style.display = 'none'; };
    document.getElementById('adm-user-form').onsubmit = saveUserModal;
    document.getElementById('adm-f-group').onchange = function () { populateSupervisorDropdown(this.value, ''); };
    document.querySelectorAll('.adm-role-chk').forEach(function (chk) { chk.onchange = toggleScholarFields; });

    var onFilter = function () {
      renderTable(
        document.getElementById('adm-search').value,
        document.getElementById('adm-filter-group').value,
        document.getElementById('adm-filter-role').value
      );
    };
    document.getElementById('adm-search').oninput = onFilter;
    document.getElementById('adm-filter-group').onchange = onFilter;
    document.getElementById('adm-filter-role').onchange = onFilter;

    await reloadAndRender();
  }

  global.SRM_ADMIN_USERS = { mount: mount };
}(window));
