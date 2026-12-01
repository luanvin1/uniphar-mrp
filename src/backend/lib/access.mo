import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Common "../types/common";

module {
  public type AccessState = {
    var records : Map.Map<Principal, Common.AccessRecord>;
    var initialized : Bool;
  };

  func isDepartment(department : Text) : Bool {
    Common.DEPARTMENTS.any(func d = d == department);
  };

  /// Returns the caller's access record, creating a pending record on first
  /// call. The very first caller becomes admin, auto-approved, department
  /// "Diretoria Industrial".
  public func getOrCreate(state : AccessState, caller : Principal) : Common.AccessRecord {
    switch (state.records.get(caller)) {
      case (?record) { record };
      case null {
        let now = Time.now();
        let record : Common.AccessRecord = if (not state.initialized) {
          state.initialized := true;
          {
            principal = caller;
            displayName = null;
            department = Common.ADMIN_DEPARTMENT;
            status = #approved;
            role = #admin;
            createdAt = now;
            approvedAt = ?now;
          };
        } else {
          {
            principal = caller;
            displayName = null;
            department = "";
            status = #pending;
            role = #user;
            createdAt = now;
            approvedAt = null;
          };
        };
        state.records.add(caller, record);
        record;
      };
    };
  };

  /// True when the caller's access status is #approved.
  public func isApproved(state : AccessState, caller : Principal) : Bool {
    switch (state.records.get(caller)) {
      case (?record) { record.status == #approved };
      case null { false };
    };
  };

  /// True when the caller's access role is #admin.
  public func isAdmin(state : AccessState, caller : Principal) : Bool {
    switch (state.records.get(caller)) {
      case (?record) { record.role == #admin };
      case null { false };
    };
  };

  /// Traps unless the caller is approved. Used by every cadastros endpoint.
  public func requireApproved(state : AccessState, caller : Principal) : () {
    if (not isApproved(state, caller)) {
      Runtime.trap("Acesso negado: apenas usuários aprovados podem acessar este recurso");
    };
  };

  /// Traps unless the caller is admin.
  public func requireAdmin(state : AccessState, caller : Principal) : () {
    if (not isAdmin(state, caller)) {
      Runtime.trap("Acesso negado: apenas administradores podem executar esta ação");
    };
  };

  /// All access records, newest first.
  public func list(state : AccessState) : [Common.AccessRecord] {
    let all = state.records.values().toArray();
    all.sort(func (a, b) = Int.compare(b.createdAt, a.createdAt));
  };

  /// Approve a principal with a department (admin only).
  public func approve(state : AccessState, caller : Principal, target : Principal, department : Text) : () {
    requireAdmin(state, caller);
    if (not isDepartment(department)) {
      Runtime.trap("Departamento inválido");
    };
    let now = Time.now();
    switch (state.records.get(target)) {
      case (?record) {
        state.records.add(target, {
          record with
          department;
          status = #approved;
          approvedAt = ?now;
        });
      };
      case null {
        state.records.add(target, {
          principal = target;
          displayName = null;
          department;
          status = #approved;
          role = #user;
          createdAt = now;
          approvedAt = ?now;
        });
      };
    };
  };

  /// Reject a principal (admin only).
  public func reject(state : AccessState, caller : Principal, target : Principal) : () {
    requireAdmin(state, caller);
    switch (state.records.get(target)) {
      case (?record) {
        state.records.add(target, { record with status = #rejected });
      };
      case null {
        Runtime.trap("Solicitação de acesso não encontrada");
      };
    };
  };

  /// Convert an internal record to the shared view.
  public func toInfo(record : Common.AccessRecord) : Common.AccessInfo {
    {
      principal = record.principal;
      displayName = record.displayName;
      department = record.department;
      status = record.status;
      role = record.role;
      createdAt = record.createdAt;
      approvedAt = record.approvedAt;
    };
  };
};
