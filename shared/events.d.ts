/**
 * @packageDocumentation Defines built-in events from Panorama's events system
 * @example Declaring new events
 * You can define new event types by redeclaring the GlobalEventNameMap interface with your new events. This is required when using Typescript and `ALLOW_MISSING_EVENTS` is `false`.
 * ```js
 * interface GlobalEventNameMap {
 *   MyCustomEvent:    (yippee: boolean) => void;
 * }
 * ```
 */


/** Defines built-in panel events from Panorama's events system. */
interface PanelEventNameMap {
	'Activated':							(source: PanelEventSource) => void,
	'AddStyle':								(cls: string) => void,
	'AddStyleToEachChild':					(cls: string) => void,
	'AvatarImageLoaded': 					() => void,
	'Cancelled':							(source: PanelEventSource) => void,
	'CarouselAutoScroll':					(autoscroll_id: number) => void,
	'CarouselChildrenChanged':				() => void,
	'CarouselNavIncrementSelectedIndex':	(inc: number) => void,
	'CarouselNavSetSelectedIndex':			(index: number) => void,
	'CheckChildrenScrolledInputView':		() => void,
	'ClearImageSource':						() => void,
	/** This is right-clicking! */
	'ContextMenu':							(source: PanelEventSource) => void,
	'ContextMenuEvent':						(eventText: string) => void,
	'DragStart':							(info: DragEventInfo) => void,
	'DragEnd':								() => void,
	'DragEnter':							() => void,
	'DragDrop':								() => void,
	'DragLeave':							() => void,
	'DragScrollStart':						() => void,
	'DragScrollMouseMove':					(lastX: int32, lastY: int32, newX: int32, newY: int32) => void,
	'DragScrollEnd':						(lastX: int32, lastY: int32, velocityX: float, velocityY: float) => void,
	'DropDownSelectedionChanged':			() => void,
	'DropInputFocus':						() => void,
	'DualSliderValueChanged':				(value1: float, value2: float) => void,
	'GamepadInput':							(input: number) => void,
	'GamepadInputDown':						(input: number) => void,
	'GamepadInputUp':						(input: number) => void,
	'GenericPopupButtonClicked':			() => void,
	'GenericTextEntryPopupButtonClicked':	() => void,
	'IfHasClassEvent':						(cls: string, eventToFire: string) => void,
	'IfHoverOtherEvent':					(othersourceID: string, eventToFire: string) => void,
	'IfNotHasClassEvent':					(cls: string, eventToFire: string) => void,
	'IfNotHoverOtherEvent':					(othersourceID: string, eventToFire: string) => void,
	'ImageFailedLoad':						() => void,
	'InputFocusLost':						(panel: GenericPanel) => void,
	'KeyBinderNewBind':						() => void,
	'MouseScroll':							(scroll: int32) => void,
	'MovePanelDown':						(repeatCount: int32) => void,
	'MovePanelLeft':						(repeatCount: int32) => void,
	'MovePanelRight':						(repeatCount: int32) => void,
	'MovePanelUp':							(repeatCount: int32) => void,
	'NStateButtonStateChanged':				(state: int32) => void,
	'NStateButtonStateReset':				(state: int32) => void,
	'NumberEntryChanged':					() => void,
	'PagePanelDown':						() => void,
	'PagePanelLeft':						() => void,
	'PagePanelRight':						() => void,
	'PagePanelUp':							() => void,
	'PanelLoaded':							() => void,
	'PanelStyleChanged':					() => void,
	'PanoramaCastVoteNo':					() => void,
	'PanoramaCastVoteYes':					() => void,
	'PropertyTransitionEnd':				(propertyName: keyof Style) => void,
	'RadioSelected':						(selected: string) => void,
	'RemoveStyle':							(cls: string) => void,
	'RemoveStyleFromEachChild':				(cls: string) => void,
	'ResetCarouselMouseWheelCounts':		() => void,
	/** Fired when panel has been scrolled */
	'Scroll':								() => void,
	'ScrolledIntoView':						() => void,
	'ScrollOutOfView':						() => void,
	'ScrollPanelDown':						() => void,
	'ScrollPanelIntoView':					(scrollBehavior: ScrollBehavior, immediate: boolean) => void,
	'ScrollPanelLeft':						() => void,
	'ScrollPanelRight':						() => void,
	'ScrollPanelUp':						() => void,
	'ScrollToBottom':						() => void,
	'ScrollToDelayLoadListItem':			(scrollIndex: int32, scrollBehavior: ScrollBehavior, immediateScroll: boolean) => void,
	'ScrollToTop':							() => void,
	'SetCarouselSelectedChild':				() => void,
	'SetChildPanelsSelected':				(selected: boolean) => void,
	'SetImageSource':						(source: string) => void,
	'SetInputFocus':						() => void,
	'SetPanelEnabled':						(enabled: boolean) => void,
	'SetPanelSelected':						(selected: boolean) => void,
	'StyleClassesChanged':					() => void,
	'StyleFlagsChanged':					() => void,
	'SwitchStyle':							(slot: string, cls: string) => void,
	/** Call RaiseChangeEvents() to enable */
	'TextEntryChanged':						(text: string) => void,
	'TextEntryCopyFromClipboard':			() => void,
	'TextEntryCutFromClipboard':			() => void,
	'TextEntryHideTextInputHandler':		() => void,
	'TextEntryInsertFromClipboard':			() => void,
	/** @deprecated Use .text property */
	'TextEntrySetText':						(text: string) => void,
	'TextEntryShowTextInputHandler':		() => void,
	'TextEntrySubmit':						(text: string) => void,
	'TextEntryUpdate':						() => void,
	'TogglePanelSelected':					() => void,
	'ToggleStyle':							(cls: string) => void,
	'TooltipVisible':						() => void,
	'TooltipHidden':						() => void,
	'TriggerStyle':							(cls: string) => void,
	'UpdateFocusAndDirtyChildStyles':		() => void,
	'AdvanceAnimatedImageStripFrame':		() => void,
	'VUMeterBarsChanged':					(numactivebars: number) => void,
	'ToastContainerCheckShowNewToasts':		() => void,
	'DismissToast':							() => void,
	'ToastShown':							() => void,
	'ToastHidden':							() => void,
}

/** Defines built-in global events from Panorama's events system. */
interface GlobalEventNameMap {
	'AsyncEvent':							(delay: duration, eventToFire: string) => void,
	'MainMenuResumeGame':					() => void,
	'MainMenuPauseGame':					() => void,
	'MainMenuDisconnect':					() => void,
	'QuitConfirmed':						() => void,
	'ShowPauseMenu':						() => void,
	'HidePauseMenu':						() => void,
	'ShowMainMenu':							() => void,
	'HideMainMenu':							() => void,
	'GameUIStateChanged':					(oldState: GameUIState, newState: GameUIState) => void,
	'HudProcessInput':						() => void,
	'HudThink':								() => void,
	'ShowIntroMovie':						() => void,
	'HideIntroMovie':						() => void,
	'DemoPlaybackControl':					(str: string, flt: float) => void,
	'GameEventFired':						(event: string) => void,
	'LayoutReloaded':						() => void,
	'PageDown':								() => void,
	'PageLeft':								() => void,
	'PageRight':							() => void,
	'PageUp':								() => void,
	'PanoramaGameTimeJumpEvent':			(time: duration) => void,
	'ScrollDown':							() => void,
	'ScrollLeft':							() => void,
	'ScrollRight':							() => void,
	'ScrollUp':								() => void,
	'ShowCenterPrintText':					(message: string, priority: unknown) => void,
	'ShowVoteContextMenu':					() => void,
	'StaticHudMenu_EntrySelected':			(panel: Panel) => void,
	'UnloadLoadingScreenAndReinit':			() => void,
	'LevelInitPostEntity':					() => void,
	'NewConsoleMessages': 					() => void,
	'SliderFocusChanged':					(sourceID: string, focused: boolean) => void,
	'SliderProgressChanged':				(sourceID: string) => void,
	'SliderValueChanged':					(sourceID: string, value: float) => void,
	'SpinnerValueChanged':					(sourceID: string, value: float) => void,
	'ObserverTargetChanged':				(entIndex: int32) => void,
	'MapLoaded':							(mapName: string, isBackgroundMap: boolean) => void,
	'MapUnloaded':							() => void,
	'Cancelled':							(sourceID: string, source: PanelEventSource) => void,
	'PopulateLoadingScreen':				(info: LevelLoadInfo) => void,
	'ApplyVideoSettings':					() => void,
	'VideoSettingsInit':					() => void,
	'VideoSettingsResetDefault':			() => void,
	'ToggleConsole':						() => void,
	/** Fired after a SettingsKeyBinder stops capturing input, whether a key was bound, unbound, or the capture was cancelled */
	'SettingsKeyBinder_CaptureEnded':		() => void,
}

/** Represents the info object provided by a DragEvent */
interface DragEventInfo {
	removePositionBeforeDrop: boolean;
	offsetX: number;
	offsetY: number;
	displayPanel: Panel | null;
}

/** Represents the info object provided by PopulateLoadingScreen */
interface LevelLoadInfo {
	mapName: string;
	mapGroup: string;
	isBackgroundMap: boolean;
}
