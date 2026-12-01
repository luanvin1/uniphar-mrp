import Principal "mo:core/Principal";

module {
  /// Nanosecond timestamp from Time.now() (signed Int).
  public type Timestamp = Int;

  /// Monotonic identifier for cadastro records.
  public type Id = Nat;

  /// Access lifecycle for an internal user.
  public type AccessStatus = {
    #pending;
    #approved;
    #rejected;
  };

  /// Application role. Mirrors the authorization package's admin/user split.
  public type AppRole = {
    #admin;
    #user;
  };

  /// Persisted access record for one principal.
  public type AccessRecord = {
    principal : Principal;
    displayName : ?Text;
    department : Text;
    status : AccessStatus;
    role : AppRole;
    createdAt : Timestamp;
    approvedAt : ?Timestamp;
  };

  /// Shared view returned to the caller describing their own access.
  public type AccessInfo = {
    principal : Principal;
    displayName : ?Text;
    department : Text;
    status : AccessStatus;
    role : AppRole;
    createdAt : Timestamp;
    approvedAt : ?Timestamp;
  };

  /// Fixed department list for the company.
  public let DEPARTMENTS : [Text] = [
    "Vendas",
    "PCP",
    "Produção",
    "Qualidade",
    "Suprimentos",
    "Diretoria Industrial",
  ];

  /// Department assigned to the first (auto-promoted) admin.
  public let ADMIN_DEPARTMENT : Text = "Diretoria Industrial";
};
