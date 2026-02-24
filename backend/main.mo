import Order "mo:core/Order";
import Array "mo:core/Array";
import List "mo:core/List";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public type LeaderBoardEntry = {
    nickname : Text;
    level : Nat;
    goals : Nat;
    striker : Text;
    goalkeeper : Text;
  };

  module LeaderBoardEntry {
    public func compareByLevelThenGoals(entry1 : LeaderBoardEntry, entry2 : LeaderBoardEntry) : Order.Order {
      switch (Nat.compare(entry2.level, entry1.level)) {
        case (#equal) { Nat.compare(entry2.goals, entry1.goals) };
        case (order) { order };
      };
    };
  };

  let leaderBoard = List.empty<LeaderBoardEntry>();

  public shared ({ caller }) func addScore(newEntry : LeaderBoardEntry) : async () {
    let isNicknameUsed = leaderBoard.any(func(entry : LeaderBoardEntry) : Bool { entry.nickname == newEntry.nickname });
    if (isNicknameUsed) {
      Runtime.trap("Nickname already used");
    };
    leaderBoard.add(newEntry);
  };

  public query func getTopLeaderboardEntries() : async [LeaderBoardEntry] {
    let sortedEntries = leaderBoard.toArray().sort(LeaderBoardEntry.compareByLevelThenGoals);
    let limit = if (sortedEntries.size() < 20) { sortedEntries.size() } else { 20 };
    Array.tabulate(
      limit,
      func(i : Nat) : LeaderBoardEntry {
        sortedEntries[i];
      },
    );
  };
};
