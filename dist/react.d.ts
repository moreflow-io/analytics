import { type AnchorHTMLAttributes, type ImgHTMLAttributes, type ReactNode } from 'react';
import { type AnalyticsInitOptions, type ContentAssignments, consent, type FeatureFlagAssignments, type FeatureFlagPayload, type FeatureFlagProperties, identify, register, reset, track, unregister, type VariantAssignments } from './index';
import type { SlotExperiments } from './slot-experiments';
export type AnalyticsProviderProps = AnalyticsInitOptions & {
    /**
     * Platform-assigned variants, the same on the server and in the browser
     * (on the site platform: the parsed `x-mf-variants` request header). Leave it
     * out off-platform so the tracker's browser-side assignment applies.
     */
    variants?: VariantAssignments | undefined;
    /** Platform-assigned content (the parsed `x-mf-content` header); read by {@link useContentSlot}. */
    content?: ContentAssignments | undefined;
    /**
     * The experiment that owns each content slot (the parsed `x-mf-slot-experiments` header, slot-experiments.ts). A rendered
     * slot records its experiment's `exposure` once per page view, so a content or product-binding experiment is measured
     * without `useVariant`. Pass it next to `content`.
     */
    slotExperiments?: SlotExperiments | undefined;
    /** Platform feature flag decisions (the parsed `x-mf-flags` request header); read by {@link useFeatureFlag}. */
    flags?: FeatureFlagAssignments | undefined;
    children?: ReactNode;
};
/**
 * Loads the tracker once on mount and provides platform variants, content and flags to the hooks. The tracker reports
 * `npm/react`; the TanStack Start entry's provider reports `npm/tanstack-start` through {@link ProviderSourceContext}.
 */
export declare function AnalyticsProvider({ siteKey, src, antiFlicker, beforeSend, debug, variants, content, slotExperiments, flags, children, }: AnalyticsProviderProps): import("react").FunctionComponentElement<import("react").ProviderProps<Readonly<Record<string, string>> | undefined>>;
/**
 * The text of a content slot: the assigned variant's copy, else `fallback` (the site's own copy).
 * Read synchronously from the provider, so server rendering and hydration render the same text.
 */
export declare function useContentSlot(id: string, fallback: string): string;
/**
 * Renders a content slot as plain text (no wrapper element, so layout stays as it is):
 * `<ContentSlot id="hero.headline">Default copy</ContentSlot>`.
 */
export declare function ContentSlot({ id, children }: {
    id: string;
    children?: string;
}): import("react").FunctionComponentElement<import("react").FragmentProps>;
/**
 * The target of a link slot: the assigned variant's string, else `fallback` (the site's own target). Only a path on the
 * site or an https URL is ever returned for an assignment; `javascript:` and other schemes fall back.
 */
export declare function useContentLink(id: string, fallback: string): string;
/** The source of an image slot: the assigned variant's served image URL (https only), else `fallback`. */
export declare function useContentImage(id: string, fallback: string): string;
export type ContentLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
    /** Slot id of the link (a `link` slot of moreflow.slots.json), for example `featured.cta_url`. */
    id: string;
    /** The site's own target, rendered without an assignment. */
    href: string;
    children?: ReactNode;
};
/**
 * Renders a link slot as an anchor: `<ContentLink id="featured.cta_url" href="/kontakt">Termin buchen</ContentLink>`.
 * The label stays the children (use a text slot such as `featured.cta_label` for it). An assigned target is a path on
 * the site or an https URL (getContentLink drops anything else, so `javascript:` never renders); an assigned absolute
 * target gets `rel="noopener"` so the opened page cannot reach this window. `href` is the site's own target.
 */
export declare function ContentLink({ id, href, rel, children, ...anchor }: ContentLinkProps): import("react").DetailedReactHTMLElement<{
    dangerouslySetInnerHTML?: {
        __html: string | TrustedHTML;
    } | undefined;
    onCopy?: import("react").ClipboardEventHandler<HTMLAnchorElement> | undefined;
    onCopyCapture?: import("react").ClipboardEventHandler<HTMLAnchorElement> | undefined;
    onCut?: import("react").ClipboardEventHandler<HTMLAnchorElement> | undefined;
    onCutCapture?: import("react").ClipboardEventHandler<HTMLAnchorElement> | undefined;
    onPaste?: import("react").ClipboardEventHandler<HTMLAnchorElement> | undefined;
    onPasteCapture?: import("react").ClipboardEventHandler<HTMLAnchorElement> | undefined;
    onCompositionEnd?: import("react").CompositionEventHandler<HTMLAnchorElement> | undefined;
    onCompositionEndCapture?: import("react").CompositionEventHandler<HTMLAnchorElement> | undefined;
    onCompositionStart?: import("react").CompositionEventHandler<HTMLAnchorElement> | undefined;
    onCompositionStartCapture?: import("react").CompositionEventHandler<HTMLAnchorElement> | undefined;
    onCompositionUpdate?: import("react").CompositionEventHandler<HTMLAnchorElement> | undefined;
    onCompositionUpdateCapture?: import("react").CompositionEventHandler<HTMLAnchorElement> | undefined;
    onFocus?: import("react").FocusEventHandler<HTMLAnchorElement> | undefined;
    onFocusCapture?: import("react").FocusEventHandler<HTMLAnchorElement> | undefined;
    onBlur?: import("react").FocusEventHandler<HTMLAnchorElement> | undefined;
    onBlurCapture?: import("react").FocusEventHandler<HTMLAnchorElement> | undefined;
    onChange?: import("react").ChangeEventHandler<HTMLAnchorElement, Element> | undefined;
    onChangeCapture?: import("react").ChangeEventHandler<HTMLAnchorElement, Element> | undefined;
    onBeforeInput?: import("react").InputEventHandler<HTMLAnchorElement> | undefined;
    onBeforeInputCapture?: import("react").InputEventHandler<HTMLAnchorElement> | undefined;
    onInput?: import("react").InputEventHandler<HTMLAnchorElement> | undefined;
    onInputCapture?: import("react").InputEventHandler<HTMLAnchorElement> | undefined;
    onReset?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onResetCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSubmit?: import("react").SubmitEventHandler<HTMLAnchorElement> | undefined;
    onSubmitCapture?: import("react").SubmitEventHandler<HTMLAnchorElement> | undefined;
    onInvalid?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onInvalidCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoad?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onError?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onErrorCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onKeyDown?: import("react").KeyboardEventHandler<HTMLAnchorElement> | undefined;
    onKeyDownCapture?: import("react").KeyboardEventHandler<HTMLAnchorElement> | undefined;
    onKeyPress?: import("react").KeyboardEventHandler<HTMLAnchorElement> | undefined;
    onKeyPressCapture?: import("react").KeyboardEventHandler<HTMLAnchorElement> | undefined;
    onKeyUp?: import("react").KeyboardEventHandler<HTMLAnchorElement> | undefined;
    onKeyUpCapture?: import("react").KeyboardEventHandler<HTMLAnchorElement> | undefined;
    onAbort?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onAbortCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onCanPlay?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onCanPlayCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onCanPlayThrough?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onCanPlayThroughCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onDurationChange?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onDurationChangeCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onEmptied?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onEmptiedCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onEncrypted?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onEncryptedCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onEnded?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onEndedCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadedData?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadedDataCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadedMetadata?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadedMetadataCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadStart?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onLoadStartCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onPause?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onPauseCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onPlay?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onPlayCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onPlaying?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onPlayingCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onProgress?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onProgressCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onRateChange?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onRateChangeCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSeeked?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSeekedCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSeeking?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSeekingCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onStalled?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onStalledCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSuspend?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSuspendCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onTimeUpdate?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onTimeUpdateCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onVolumeChange?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onVolumeChangeCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onWaiting?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onWaitingCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onAuxClick?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onAuxClickCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onClick?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onClickCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onContextMenu?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onContextMenuCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onDoubleClick?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onDoubleClickCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onDrag?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragEnd?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragEndCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragEnter?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragEnterCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragExit?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragExitCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragLeave?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragLeaveCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragOver?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragOverCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragStart?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDragStartCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDrop?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onDropCapture?: import("react").DragEventHandler<HTMLAnchorElement> | undefined;
    onMouseDown?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseDownCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseEnter?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseLeave?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseMove?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseMoveCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseOut?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseOutCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseOver?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseOverCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseUp?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onMouseUpCapture?: import("react").MouseEventHandler<HTMLAnchorElement> | undefined;
    onSelect?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onSelectCapture?: import("react").ReactEventHandler<HTMLAnchorElement> | undefined;
    onTouchCancel?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchCancelCapture?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchEnd?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchEndCapture?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchMove?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchMoveCapture?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchStart?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onTouchStartCapture?: import("react").TouchEventHandler<HTMLAnchorElement> | undefined;
    onPointerDown?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerDownCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerMove?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerMoveCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerUp?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerUpCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerCancel?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerCancelCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerEnter?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerLeave?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerOver?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerOverCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerOut?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onPointerOutCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onGotPointerCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onGotPointerCaptureCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onLostPointerCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onLostPointerCaptureCapture?: import("react").PointerEventHandler<HTMLAnchorElement> | undefined;
    onScroll?: import("react").UIEventHandler<HTMLAnchorElement> | undefined;
    onScrollCapture?: import("react").UIEventHandler<HTMLAnchorElement> | undefined;
    onScrollEnd?: import("react").UIEventHandler<HTMLAnchorElement> | undefined;
    onScrollEndCapture?: import("react").UIEventHandler<HTMLAnchorElement> | undefined;
    onWheel?: import("react").WheelEventHandler<HTMLAnchorElement> | undefined;
    onWheelCapture?: import("react").WheelEventHandler<HTMLAnchorElement> | undefined;
    onAnimationStart?: import("react").AnimationEventHandler<HTMLAnchorElement> | undefined;
    onAnimationStartCapture?: import("react").AnimationEventHandler<HTMLAnchorElement> | undefined;
    onAnimationEnd?: import("react").AnimationEventHandler<HTMLAnchorElement> | undefined;
    onAnimationEndCapture?: import("react").AnimationEventHandler<HTMLAnchorElement> | undefined;
    onAnimationIteration?: import("react").AnimationEventHandler<HTMLAnchorElement> | undefined;
    onAnimationIterationCapture?: import("react").AnimationEventHandler<HTMLAnchorElement> | undefined;
    onToggle?: import("react").ToggleEventHandler<HTMLAnchorElement> | undefined;
    onBeforeToggle?: import("react").ToggleEventHandler<HTMLAnchorElement> | undefined;
    onTransitionCancel?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionCancelCapture?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionEnd?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionEndCapture?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionRun?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionRunCapture?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionStart?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    onTransitionStartCapture?: import("react").TransitionEventHandler<HTMLAnchorElement> | undefined;
    "aria-activedescendant"?: string | undefined;
    "aria-atomic"?: ("false" | "true" | boolean) | undefined;
    "aria-autocomplete"?: "none" | "inline" | "list" | "both" | undefined;
    "aria-braillelabel"?: string | undefined;
    "aria-brailleroledescription"?: string | undefined;
    "aria-busy"?: ("false" | "true" | boolean) | undefined;
    "aria-checked"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-colcount"?: number | undefined;
    "aria-colindex"?: number | undefined;
    "aria-colindextext"?: string | undefined;
    "aria-colspan"?: number | undefined;
    "aria-controls"?: string | undefined;
    "aria-current"?: boolean | "false" | "true" | "page" | "step" | "location" | "date" | "time" | undefined;
    "aria-describedby"?: string | undefined;
    "aria-description"?: string | undefined;
    "aria-details"?: string | undefined;
    "aria-disabled"?: ("false" | "true" | boolean) | undefined;
    "aria-dropeffect"?: "none" | "copy" | "execute" | "link" | "move" | "popup" | undefined;
    "aria-errormessage"?: string | undefined;
    "aria-expanded"?: ("false" | "true" | boolean) | undefined;
    "aria-flowto"?: string | undefined;
    "aria-grabbed"?: ("false" | "true" | boolean) | undefined;
    "aria-haspopup"?: boolean | "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog" | undefined;
    "aria-hidden"?: ("false" | "true" | boolean) | undefined;
    "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling" | undefined;
    "aria-keyshortcuts"?: string | undefined;
    "aria-label"?: string | undefined;
    "aria-labelledby"?: string | undefined;
    "aria-level"?: number | undefined;
    "aria-live"?: "off" | "assertive" | "polite" | undefined;
    "aria-modal"?: ("false" | "true" | boolean) | undefined;
    "aria-multiline"?: ("false" | "true" | boolean) | undefined;
    "aria-multiselectable"?: ("false" | "true" | boolean) | undefined;
    "aria-orientation"?: "horizontal" | "vertical" | undefined;
    "aria-owns"?: string | undefined;
    "aria-placeholder"?: string | undefined;
    "aria-posinset"?: number | undefined;
    "aria-pressed"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-readonly"?: ("false" | "true" | boolean) | undefined;
    "aria-relevant"?: "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text" | "text additions" | "text removals" | undefined;
    "aria-required"?: ("false" | "true" | boolean) | undefined;
    "aria-roledescription"?: string | undefined;
    "aria-rowcount"?: number | undefined;
    "aria-rowindex"?: number | undefined;
    "aria-rowindextext"?: string | undefined;
    "aria-rowspan"?: number | undefined;
    "aria-selected"?: ("false" | "true" | boolean) | undefined;
    "aria-setsize"?: number | undefined;
    "aria-sort"?: "none" | "ascending" | "descending" | "other" | undefined;
    "aria-valuemax"?: number | undefined;
    "aria-valuemin"?: number | undefined;
    "aria-valuenow"?: number | undefined;
    "aria-valuetext"?: string | undefined;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | readonly string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters" | undefined | (string & {});
    autoFocus?: boolean | undefined;
    className?: string | undefined;
    contentEditable?: ("false" | "true" | boolean) | "inherit" | "plaintext-only" | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: ("false" | "true" | boolean) | undefined;
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | undefined;
    hidden?: boolean | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: ("false" | "true" | boolean) | undefined;
    style?: import("react").CSSProperties | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: "yes" | "no" | undefined;
    radioGroup?: string | undefined;
    role?: import("react").AriaRole | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: "on" | "off" | undefined;
    popover?: "" | "auto" | "manual" | "hint" | undefined;
    popoverTargetAction?: "toggle" | "show" | "hide" | undefined;
    popoverTarget?: string | undefined;
    inert?: boolean | undefined;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined;
    is?: string | undefined;
    exportparts?: string | undefined;
    part?: string | undefined;
    download?: any;
    hrefLang?: string | undefined;
    media?: string | undefined;
    ping?: string | undefined;
    target?: import("react").HTMLAttributeAnchorTarget | undefined;
    type?: string | undefined;
    referrerPolicy?: import("react").HTMLAttributeReferrerPolicy | undefined;
    href: string;
    rel?: string;
    'data-mf-slot': string;
}, HTMLElement>;
export type ContentImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'> & {
    /** Slot id of the image (an `image` slot of moreflow.slots.json), for example `featured.image`. */
    id: string;
    /** The site's own image, rendered without an assignment. */
    src: string;
    alt: string;
    /** Text slot of the alternative text, for example `featured.image_alt`; `alt` without an assignment. */
    altId?: string | undefined;
};
/** Renders an image slot: `<ContentImage id="featured.image" altId="featured.image_alt" src="/hero.jpg" alt="Our studio" />`. */
export declare function ContentImage({ id, src, alt, altId, ...image }: ContentImageProps): import("react").DetailedReactHTMLElement<{
    children?: ReactNode | undefined;
    dangerouslySetInnerHTML?: {
        __html: string | TrustedHTML;
    } | undefined;
    onCopy?: import("react").ClipboardEventHandler<HTMLImageElement> | undefined;
    onCopyCapture?: import("react").ClipboardEventHandler<HTMLImageElement> | undefined;
    onCut?: import("react").ClipboardEventHandler<HTMLImageElement> | undefined;
    onCutCapture?: import("react").ClipboardEventHandler<HTMLImageElement> | undefined;
    onPaste?: import("react").ClipboardEventHandler<HTMLImageElement> | undefined;
    onPasteCapture?: import("react").ClipboardEventHandler<HTMLImageElement> | undefined;
    onCompositionEnd?: import("react").CompositionEventHandler<HTMLImageElement> | undefined;
    onCompositionEndCapture?: import("react").CompositionEventHandler<HTMLImageElement> | undefined;
    onCompositionStart?: import("react").CompositionEventHandler<HTMLImageElement> | undefined;
    onCompositionStartCapture?: import("react").CompositionEventHandler<HTMLImageElement> | undefined;
    onCompositionUpdate?: import("react").CompositionEventHandler<HTMLImageElement> | undefined;
    onCompositionUpdateCapture?: import("react").CompositionEventHandler<HTMLImageElement> | undefined;
    onFocus?: import("react").FocusEventHandler<HTMLImageElement> | undefined;
    onFocusCapture?: import("react").FocusEventHandler<HTMLImageElement> | undefined;
    onBlur?: import("react").FocusEventHandler<HTMLImageElement> | undefined;
    onBlurCapture?: import("react").FocusEventHandler<HTMLImageElement> | undefined;
    onChange?: import("react").ChangeEventHandler<HTMLImageElement, Element> | undefined;
    onChangeCapture?: import("react").ChangeEventHandler<HTMLImageElement, Element> | undefined;
    onBeforeInput?: import("react").InputEventHandler<HTMLImageElement> | undefined;
    onBeforeInputCapture?: import("react").InputEventHandler<HTMLImageElement> | undefined;
    onInput?: import("react").InputEventHandler<HTMLImageElement> | undefined;
    onInputCapture?: import("react").InputEventHandler<HTMLImageElement> | undefined;
    onReset?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onResetCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSubmit?: import("react").SubmitEventHandler<HTMLImageElement> | undefined;
    onSubmitCapture?: import("react").SubmitEventHandler<HTMLImageElement> | undefined;
    onInvalid?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onInvalidCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoad?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onError?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onErrorCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onKeyDown?: import("react").KeyboardEventHandler<HTMLImageElement> | undefined;
    onKeyDownCapture?: import("react").KeyboardEventHandler<HTMLImageElement> | undefined;
    onKeyPress?: import("react").KeyboardEventHandler<HTMLImageElement> | undefined;
    onKeyPressCapture?: import("react").KeyboardEventHandler<HTMLImageElement> | undefined;
    onKeyUp?: import("react").KeyboardEventHandler<HTMLImageElement> | undefined;
    onKeyUpCapture?: import("react").KeyboardEventHandler<HTMLImageElement> | undefined;
    onAbort?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onAbortCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onCanPlay?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onCanPlayCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onCanPlayThrough?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onCanPlayThroughCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onDurationChange?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onDurationChangeCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onEmptied?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onEmptiedCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onEncrypted?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onEncryptedCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onEnded?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onEndedCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadedData?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadedDataCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadedMetadata?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadedMetadataCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadStart?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onLoadStartCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onPause?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onPauseCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onPlay?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onPlayCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onPlaying?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onPlayingCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onProgress?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onProgressCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onRateChange?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onRateChangeCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSeeked?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSeekedCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSeeking?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSeekingCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onStalled?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onStalledCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSuspend?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSuspendCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onTimeUpdate?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onTimeUpdateCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onVolumeChange?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onVolumeChangeCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onWaiting?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onWaitingCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onAuxClick?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onAuxClickCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onClick?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onClickCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onContextMenu?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onContextMenuCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onDoubleClick?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onDoubleClickCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onDrag?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragEnd?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragEndCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragEnter?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragEnterCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragExit?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragExitCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragLeave?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragLeaveCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragOver?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragOverCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragStart?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDragStartCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDrop?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onDropCapture?: import("react").DragEventHandler<HTMLImageElement> | undefined;
    onMouseDown?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseDownCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseEnter?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseLeave?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseMove?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseMoveCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseOut?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseOutCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseOver?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseOverCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseUp?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onMouseUpCapture?: import("react").MouseEventHandler<HTMLImageElement> | undefined;
    onSelect?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onSelectCapture?: import("react").ReactEventHandler<HTMLImageElement> | undefined;
    onTouchCancel?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchCancelCapture?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchEnd?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchEndCapture?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchMove?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchMoveCapture?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchStart?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onTouchStartCapture?: import("react").TouchEventHandler<HTMLImageElement> | undefined;
    onPointerDown?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerDownCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerMove?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerMoveCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerUp?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerUpCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerCancel?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerCancelCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerEnter?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerLeave?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerOver?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerOverCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerOut?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onPointerOutCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onGotPointerCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onGotPointerCaptureCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onLostPointerCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onLostPointerCaptureCapture?: import("react").PointerEventHandler<HTMLImageElement> | undefined;
    onScroll?: import("react").UIEventHandler<HTMLImageElement> | undefined;
    onScrollCapture?: import("react").UIEventHandler<HTMLImageElement> | undefined;
    onScrollEnd?: import("react").UIEventHandler<HTMLImageElement> | undefined;
    onScrollEndCapture?: import("react").UIEventHandler<HTMLImageElement> | undefined;
    onWheel?: import("react").WheelEventHandler<HTMLImageElement> | undefined;
    onWheelCapture?: import("react").WheelEventHandler<HTMLImageElement> | undefined;
    onAnimationStart?: import("react").AnimationEventHandler<HTMLImageElement> | undefined;
    onAnimationStartCapture?: import("react").AnimationEventHandler<HTMLImageElement> | undefined;
    onAnimationEnd?: import("react").AnimationEventHandler<HTMLImageElement> | undefined;
    onAnimationEndCapture?: import("react").AnimationEventHandler<HTMLImageElement> | undefined;
    onAnimationIteration?: import("react").AnimationEventHandler<HTMLImageElement> | undefined;
    onAnimationIterationCapture?: import("react").AnimationEventHandler<HTMLImageElement> | undefined;
    onToggle?: import("react").ToggleEventHandler<HTMLImageElement> | undefined;
    onBeforeToggle?: import("react").ToggleEventHandler<HTMLImageElement> | undefined;
    onTransitionCancel?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionCancelCapture?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionEnd?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionEndCapture?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionRun?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionRunCapture?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionStart?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    onTransitionStartCapture?: import("react").TransitionEventHandler<HTMLImageElement> | undefined;
    "aria-activedescendant"?: string | undefined;
    "aria-atomic"?: ("false" | "true" | boolean) | undefined;
    "aria-autocomplete"?: "none" | "inline" | "list" | "both" | undefined;
    "aria-braillelabel"?: string | undefined;
    "aria-brailleroledescription"?: string | undefined;
    "aria-busy"?: ("false" | "true" | boolean) | undefined;
    "aria-checked"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-colcount"?: number | undefined;
    "aria-colindex"?: number | undefined;
    "aria-colindextext"?: string | undefined;
    "aria-colspan"?: number | undefined;
    "aria-controls"?: string | undefined;
    "aria-current"?: boolean | "false" | "true" | "page" | "step" | "location" | "date" | "time" | undefined;
    "aria-describedby"?: string | undefined;
    "aria-description"?: string | undefined;
    "aria-details"?: string | undefined;
    "aria-disabled"?: ("false" | "true" | boolean) | undefined;
    "aria-dropeffect"?: "none" | "copy" | "execute" | "link" | "move" | "popup" | undefined;
    "aria-errormessage"?: string | undefined;
    "aria-expanded"?: ("false" | "true" | boolean) | undefined;
    "aria-flowto"?: string | undefined;
    "aria-grabbed"?: ("false" | "true" | boolean) | undefined;
    "aria-haspopup"?: boolean | "false" | "true" | "menu" | "listbox" | "tree" | "grid" | "dialog" | undefined;
    "aria-hidden"?: ("false" | "true" | boolean) | undefined;
    "aria-invalid"?: boolean | "false" | "true" | "grammar" | "spelling" | undefined;
    "aria-keyshortcuts"?: string | undefined;
    "aria-label"?: string | undefined;
    "aria-labelledby"?: string | undefined;
    "aria-level"?: number | undefined;
    "aria-live"?: "off" | "assertive" | "polite" | undefined;
    "aria-modal"?: ("false" | "true" | boolean) | undefined;
    "aria-multiline"?: ("false" | "true" | boolean) | undefined;
    "aria-multiselectable"?: ("false" | "true" | boolean) | undefined;
    "aria-orientation"?: "horizontal" | "vertical" | undefined;
    "aria-owns"?: string | undefined;
    "aria-placeholder"?: string | undefined;
    "aria-posinset"?: number | undefined;
    "aria-pressed"?: boolean | "false" | "mixed" | "true" | undefined;
    "aria-readonly"?: ("false" | "true" | boolean) | undefined;
    "aria-relevant"?: "additions" | "additions removals" | "additions text" | "all" | "removals" | "removals additions" | "removals text" | "text" | "text additions" | "text removals" | undefined;
    "aria-required"?: ("false" | "true" | boolean) | undefined;
    "aria-roledescription"?: string | undefined;
    "aria-rowcount"?: number | undefined;
    "aria-rowindex"?: number | undefined;
    "aria-rowindextext"?: string | undefined;
    "aria-rowspan"?: number | undefined;
    "aria-selected"?: ("false" | "true" | boolean) | undefined;
    "aria-setsize"?: number | undefined;
    "aria-sort"?: "none" | "ascending" | "descending" | "other" | undefined;
    "aria-valuemax"?: number | undefined;
    "aria-valuemin"?: number | undefined;
    "aria-valuenow"?: number | undefined;
    "aria-valuetext"?: string | undefined;
    defaultChecked?: boolean | undefined;
    defaultValue?: string | number | readonly string[] | undefined;
    suppressContentEditableWarning?: boolean | undefined;
    suppressHydrationWarning?: boolean | undefined;
    accessKey?: string | undefined;
    autoCapitalize?: "off" | "none" | "on" | "sentences" | "words" | "characters" | undefined | (string & {});
    autoFocus?: boolean | undefined;
    className?: string | undefined;
    contentEditable?: ("false" | "true" | boolean) | "inherit" | "plaintext-only" | undefined;
    contextMenu?: string | undefined;
    dir?: string | undefined;
    draggable?: ("false" | "true" | boolean) | undefined;
    enterKeyHint?: "enter" | "done" | "go" | "next" | "previous" | "search" | "send" | undefined;
    hidden?: boolean | undefined;
    lang?: string | undefined;
    nonce?: string | undefined;
    slot?: string | undefined;
    spellCheck?: ("false" | "true" | boolean) | undefined;
    style?: import("react").CSSProperties | undefined;
    tabIndex?: number | undefined;
    title?: string | undefined;
    translate?: "yes" | "no" | undefined;
    radioGroup?: string | undefined;
    role?: import("react").AriaRole | undefined;
    about?: string | undefined;
    content?: string | undefined;
    datatype?: string | undefined;
    inlist?: any;
    prefix?: string | undefined;
    property?: string | undefined;
    rel?: string | undefined;
    resource?: string | undefined;
    rev?: string | undefined;
    typeof?: string | undefined;
    vocab?: string | undefined;
    autoCorrect?: string | undefined;
    autoSave?: string | undefined;
    color?: string | undefined;
    itemProp?: string | undefined;
    itemScope?: boolean | undefined;
    itemType?: string | undefined;
    itemID?: string | undefined;
    itemRef?: string | undefined;
    results?: number | undefined;
    security?: string | undefined;
    unselectable?: "on" | "off" | undefined;
    popover?: "" | "auto" | "manual" | "hint" | undefined;
    popoverTargetAction?: "toggle" | "show" | "hide" | undefined;
    popoverTarget?: string | undefined;
    inert?: boolean | undefined;
    inputMode?: "none" | "text" | "tel" | "url" | "email" | "numeric" | "decimal" | "search" | undefined;
    is?: string | undefined;
    exportparts?: string | undefined;
    part?: string | undefined;
    crossOrigin?: "" | "anonymous" | "use-credentials" | undefined;
    decoding?: "async" | "auto" | "sync" | undefined;
    fetchPriority?: "high" | "low" | "auto" | undefined;
    height?: number | string | undefined;
    loading?: "eager" | "lazy" | undefined;
    referrerPolicy?: import("react").HTMLAttributeReferrerPolicy | undefined;
    sizes?: string | undefined;
    srcSet?: string | undefined;
    useMap?: string | undefined;
    width?: number | string | undefined;
    src: string;
    alt: string;
    'data-mf-slot': string;
}, HTMLElement>;
/**
 * The variant name for an experiment, `'control'` without an assignment.
 * Server rendering and hydration both use only the explicit or provider
 * variants, so the markup matches; browser-side sources apply right after.
 * After mount it records the `exposure` event for running experiments.
 */
export declare function useVariant(key: string, variants?: VariantAssignments): string;
export interface VariantProps {
    /** Experiment key. */
    experiment: string;
    /** Variant name this branch renders for, for example `'b'` or `'control'`. */
    name: string;
    variants?: VariantAssignments;
    children?: ReactNode;
}
/** Renders its children only when the visitor is in the named variant. */
export declare function Variant({ experiment, name, variants, children }: VariantProps): import("react").FunctionComponentElement<import("react").FragmentProps> | null;
/** `track`, `identify`, `consent`, `register`, `unregister` and `reset` for components. */
export declare function useAnalytics(): {
    track: typeof track;
    identify: typeof identify;
    consent: typeof consent;
    register: typeof register;
    unregister: typeof unregister;
    reset: typeof reset;
};
/**
 * Whether a feature flag is on for this visitor (docs/website-analytics.md §7.5). `flags` or the provider's
 * platform decisions win for the keys they list; other keys come from the tracker once its config arrived.
 * `false` on the server and until the decision is known. Re-renders when the tracker's config arrives. `properties` are the
 * rule values the tracker evaluates the flag with (see {@link FeatureFlagProperties}).
 */
export declare function useFeatureFlag(key: string, flags?: FeatureFlagAssignments, properties?: FeatureFlagProperties): boolean;
/** The payload of a feature flag while it is on, else null (see {@link getFeatureFlagPayload}). */
export declare function useFeatureFlagPayload(key: string, properties?: FeatureFlagProperties): FeatureFlagPayload | null;
