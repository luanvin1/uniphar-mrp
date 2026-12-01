import Principal "mo:core/Principal";
import Common "../types/common";
import AccessLib "../lib/access";

mixin (accessState : AccessLib.AccessState) {
  /// Returns the caller's access info, creating a pending record on first call.
  /// The first caller becomes admin, auto-approved.
  public shared ({ caller }) func getMyAccess() : async Common.AccessInfo {
    AccessLib.toInfo(AccessLib.getOrCreate(accessState, caller));
  };

  /// Admin only: every access record, newest first.
  public query ({ caller }) func listAccessRequests() : async [Common.AccessRecord] {
    AccessLib.requireAdmin(accessState, caller);
    AccessLib.list(accessState);
  };

  /// Admin only: approve a principal with a department.
  public shared ({ caller }) func approveAccess(target : Principal, department : Text) : async () {
    AccessLib.approve(accessState, caller, target, department);
  };

  /// Admin only: reject a principal.
  public shared ({ caller }) func rejectAccess(target : Principal) : async () {
    AccessLib.reject(accessState, caller, target);
  };

  /// The fixed department list.
  public query func listDepartments() : async [Text] {
    Common.DEPARTMENTS;
  };
};
