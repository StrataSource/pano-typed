/**
 * @packageDocumentation P2:CE Multiplayer API.
 */

/**
 * Player desired team assignation
 * @group enum
 */
declare const enum LobbyTeam {
	ANY = 0,
	SPECTATOR,
	RED, // P-Body, Combine, etc.
	BLUE, // Atlas, Rebels, etc.
	COUNT
}

/**
 * Visibility of the lobby through server browser and Steam API.
 * @group enum
 */
declare const enum LobbyVisibility {
	PRIVATE = 0,
	FRIENDS_ONLY,
	PUBLIC
}

/**
 * Ready state for each client in the lobby.
 * @group enum
 */
declare const enum LobbyMemberReadyState {
	NOT_READY = 0,
	DOWNLOADING_ADDONS = 1, // User has selected to ready up, but they need to install some addon content before they can be fully ready.
	READY = 2
}

/**
 * Ready state for each client in the lobby.
 * @group enum
 */
declare const enum LobbyState {
	INVALID = 0,
	LOBBY = 1,
	LOADING = 2,
	PLAYING = 3
}

/**
 * Internal representation of a player in the lobby UI.
 */
declare interface LobbyPlayer {
	owner: boolean; // Creator/host of the lobby.
	id: steamID;
	name: string;
	state: LobbyMemberReadyState;
	team: LobbyTeam;
}

/**
 * Campaign data and state of the lobby for each client to have,
 */
declare interface LobbyData {
	state: LobbyState; // Lobby general state for the client.
	campaign: string; // Full campaign ID. `${bucket.id}/${campaign.id}`
	chapter: string; // String name of the chapter as defined by the campaign script.
	map: number; // Map ID/index in chapter order.
}

declare const enum GlobalUiObjects {
	UI_LOBBYINFO = 'LobbyInfo'
}

interface GlobalEventNameMap {
	GameDisconnection: (reason: string) => void; // Fired when the local client disconnected from the game.

	// Events specific to the local client while not in a lobby.
	PanoramaComponent_P2CELobby_LobbyJoinInProgress: (lobbyid: string) => void; // Fired when the local client is current loading into a lobby, waiting for Steam to respond.
	PanoramaComponent_P2CELobby_LobbyJoinFailed: (lobbyid: string, reason: string) => void; // Fired when the local client failed to join a lobby.
	PanoramaComponent_P2CELobby_LobbyJoined: (lobbyid: string) => void; // Fired when the local client joined a lobby.
	PanoramaComponent_P2CELobby_LobbyLeft: (lobbyid: string, reason: string) => void; // Fired when the local client left a lobby.

	// Events for the local client while in a lobby.
	PanoramaComponent_P2CELobby_LobbyStateChanged: (metadata: LobbyData) => void; // Fired when the lobby's data has changed and needs to be reflected on the client.
	PanoramaComponent_P2CELobby_PlayerStateChanged: (who: steamID, lobbyPlayer: LobbyPlayer) => void; // Fired when a player's state has changed within the lobby.
	PanoramaComponent_P2CELobby_PlayerJoined: (lobbyPlayer: LobbyPlayer) => void; // Fired when a player, not the local client, has joined the lobby.
	PanoramaComponent_P2CELobby_PlayerLeft: (lobbyPlayer: steamID) => void; // Fired when a player, not the local client, has left the lobby.
	PanoramaComponent_P2CELobby_JoiningGame: () => void; // When the local client starts joining the host's game.

	P2CELobby_PlayerBanned: (who: steamID) => void;
	P2CELobby_PlayerUnbanned: (who: steamID) => void;
	P2CELobby_PlayerKicked: (who: steamID) => void;
}

declare namespace P2CELobbyAPI {
	function CreateLobby(campaign: string): void; // Creates a lobby hosted by the local client.
	function ExitLobby(): void; // Exits the local client from the lobby.
	function IsInLobby(): boolean; // If the local client is in a lobby.
	function IsLobbyOwner(): boolean; // Check if the local client is the owner/host of the lobby.

	function OpenInviteOverlay(): boolean; // Opens the Steam Overlay invite dialog for the local client.
	function GetAllFriends(): [ { id: string } ]; // Gets the list of friends by their Steam IDs and if they are playing the game. // TODO: Replace with below signature once knowing when people are playing P2:CE is added.
	//function GetAllFriends(): [ { id: string; playing: boolean } ]; // Gets the list of friends by their Steam IDs and if they are playing the game.

	function SetReadyStatus(ready: boolean): void; // Attempt to ready up. This will start downloading addons if necessary.
	function GetPlayerList(): LobbyPlayer[]; // Get the list of current players in the lobby.

	function KickPlayer(steamID: steamID, reason: string): void; // Kick the specified player by SteamID from the lobby.
	function BanPlayer(steamID: steamID, reason: string): void; // Ban the specified player by SteamID from the lobby. Their SteamID is stored locally in the `lobbybans.kv3` on disk.
	function UnBanPlayer(steamID: steamID): void; // Remove the specified player SteamID from the ban list on disk.
	function GetBannedPlayers(): steamID[]; // Get the list of banned players SteamIDs from the local clients' ban list on disk.

	function SetTeam(steamID: steamID, desired: LobbyTeam): boolean; // Requests the current player's team to be set to the provided value. // It may fail under some circumstances.

	function GetCampaignID(): string; // Get the current full campaign ID. Ex. `${bucket.id}/${campaign.id}`
	function ChangeCampaign(campaign: string): void; // Set the current campaign by bucket and campaign ID. Ex. `${bucket.id}/${campaign.id}`
	function SetCampaignChapter(chapter: string): void; // Set the chapter to a ID specified in the campaign script.
	function SetCampaignMap(map: number): void; // Set the index of the map in the order defined in the campaign script.
}
