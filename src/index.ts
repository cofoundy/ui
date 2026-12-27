// @cofoundy/ui - Shared UI Components & Chat Widget

// Chat Widget
export { ChatWidget } from "./components/chat-widget";
export {
  ChatWidgetFloating,
  FloatingChatWidget,
  FloatingLauncher,
  FloatingWindow,
} from "./components/chat-widget";
export type {
  ChatWidgetFloatingProps,
  FloatingLauncherProps,
  FloatingWindowProps,
} from "./components/chat-widget";
export type { ChatWidgetConfig } from "./types";

// Transport types
export type {
  TransportConfig,
  WebSocketTransportConfig,
  SocketIOTransportConfig,
  AGUITransportConfig,
  TransportType,
  TransportCallbacks,
  Transport,
  FloatingConfig,
  FloatingPosition,
  WidgetMode,
  AppointmentConfirmation,
} from "./transports";
export { createWebSocketTransport } from "./transports";

// UI Components
export { Button, buttonVariants } from "./components/ui";
export type { ButtonProps, ButtonStatus, ButtonStatusLabels } from "./components/ui";
export { CalBookingButton, calBookingButtonVariants, CalendlyButton, calendlyButtonVariants } from "./components/ui";
export type { CalBookingButtonProps, CalendlyButtonProps } from "./components/ui";
export { Input } from "./components/ui";
export { Avatar, AvatarImage, AvatarFallback } from "./components/ui";
export { Spinner, spinnerVariants } from "./components/ui";
export { Toaster, toast } from "./components/ui";
export { Switch, switchVariants } from "./components/ui";
export { Badge, badgeVariants } from "./components/ui";
export { ChannelBadge, channelBadgeVariants } from "./components/ui";
export type { ChannelBadgeProps } from "./components/ui";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui";
export { Logo, logoVariants } from "./components/ui";
export type { LogoProps, LogoVariant } from "./components/ui";
export { LogoHeader, logoHeaderVariants, Wordmark } from "./components/ui";
export { NotFound, notFoundVariants } from "./components/ui";
export type { NotFoundProps } from "./components/ui";
export { CofoundyBadge, cofoundyBadgeVariants } from "./components/ui";
export type { CofoundyBadgeProps } from "./components/ui";
export { ThemeSwitcher, themeSwitcherVariants } from "./components/ui";

// Workspace governance primitives — RoleChip, ActivationNote
export { RoleChip, roleChipVariants } from "./components/ui";
export type { RoleChipProps } from "./components/ui";
export { ActivationNote, activationNoteVariants } from "./components/ui";
export type { ActivationNoteProps } from "./components/ui";

// Sidebar system components
export { Separator } from "./components/ui";
export { Skeleton } from "./components/ui";
export { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "./components/ui";
export { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./components/ui";
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectItemText,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
} from "./components/ui";
export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "./components/ui";
export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  sheetVariants,
} from "./components/ui";
export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
  sidebarMenuButtonVariants,
} from "./components/ui";
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "./components/ui";

export { CloseLabelProvider } from "./components/ui";

// Dialog
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "./components/ui";

// Danger Zone
export {
  DangerZone,
  DangerZoneHeader,
  DangerZoneItem,
  ConfirmDialog,
} from "./components/ui";
export type {
  DangerZoneProps,
  DangerZoneItemProps,
  ConfirmDialogProps,
} from "./components/ui";

// Messaging Components (Primitives)
export {
  MessageContainer,
  MessageBubble,
  messageBubbleVariants,
  type MessageBubbleProps,
  MessageAvatar,
  MessageTimestamp,
  type TimestampFormat,
  MessageStatus,
  MessageContent,
  StreamingMarkdown,
  type StreamingMarkdownProps,
  MessageMedia,
} from "./components/messaging";

// Messaging Components (Indicators)
export { AIBadge } from "./components/messaging";

// Messaging Components (Composed)
export {
  InboxMessage,
  type InboxMessageProps,
  InboxMessageList,
  type InboxMessageListProps,
  ToolInvocation,
  type ToolInvocationProps,
  type ToolInvocationState,
  type ToolInvocationLabels,
  defaultToolInvocationLabels,
  ToolInvocationStatus,
  ToolValue,
  type ToolValueFormat,
  ToolInvocationGroup,
  type ToolInvocationGroupProps,
  type ToolInvocationGroupLabels,
  defaultToolInvocationGroupLabels,
  toolInvocationVariants,
  toolInvocationStatusVariants,
} from "./components/messaging";

// Messaging Components (Inputs)
export {
  MessageComposer,
  type MessageComposerProps,
  type ComposerMode,
  type ComposerToolbarItem,
  type QuickAction as ComposerQuickAction,
} from "./components/messaging";

// Hooks
export { useWebSocket } from "./hooks";
export type { UseWebSocketOptions, UseWebSocketReturn } from "./hooks";
export { useChatTransport, createTransportConfigFromUrl } from "./hooks";
export type { UseChatTransportOptions, UseChatTransportReturn } from "./hooks";
export { useSession } from "./hooks";
export type { UseSessionOptions } from "./hooks";
export { useAutoScroll } from "./hooks";
export type { UseAutoScrollOptions, UseAutoScrollReturn } from "./hooks";
export { useIsMobile } from "./hooks";
export { useAnimatedValue } from "./hooks";
// Estrategia 6 «Wave MD» (StreamingAnimation.stories.tsx): drip adaptativo + <StreamingMarkdown>.
export { useStreamingDrip } from "./hooks";
export type { DripMode, UseStreamingDripOptions, UseStreamingDripResult } from "./hooks";
export type { UseAnimatedValueOptions } from "./hooks";
export { useMountTransition } from "./hooks";
export { useAGUI, AGUIEventType } from "./hooks";
export type {
  UseAGUIOptions,
  UseAGUIReturn,
  AGUIEvent,
  ToolCallState,
  RunState,
  RunStatus,
} from "./hooks";

// Store
export { useChatStore } from "./stores/chatStore";

// Services
export {
  MessageQueue,
  getMessageQueue,
  generateMessageId,
  type QueuedMessage,
  type QueueMessageStatus,
  type MessageQueueConfig,
} from "./services";

// Circuit Breaker
export {
  CircuitBreaker,
  CircuitBreakerOpenError,
  createCircuitBreaker,
  type CircuitBreakerState,
  type CircuitBreakerConfig,
  type CircuitBreakerStats,
  type CircuitBreakerListener,
} from "./transports";

// Connection Metrics
export {
  ConnectionMetricsCollector,
  getMetricsCollector,
  createMetricsCollector,
  type ConnectionMetrics,
  type MetricsEvent,
  type MetricsListener,
} from "./transports";

// Types (Chat Widget)
export type {
  Message,
  MessageSendStatus,
  TimeSlot,
  Appointment,
  QuickAction,
  ConnectionStatus,
  ChatState,
  Session,
  AuthStatus,
  ApiResponse,
} from "./types";

// Types (Universal Messaging)
export type {
  UniversalMessage,
  MediaAttachment,
  MessageSender,
  DeliveryStatus,
  SenderType,
  ContentFormat,
  MessageDirection,
  MediaType,
  ToolExecution,
  MessageGroup,
} from "./types/message";

// Navigation Components
export {
  NavDropdown,
  navDropdownVariants,
  type NavDropdownProps,
  type NavDropdownItem,
  type FeaturedEffect,
  NavRail,
  NavRailItem,
  NavRailSection,
  type NavRailProps,
  type NavRailItemProps,
  type NavRailSectionProps,
  NavRailOverflow,
  NavRailOverflowRow,
  type NavRailOverflowProps,
  type NavRailOverflowRowProps,
  type NavRailOverflowRenderContext,
  type NavRailOverflowTriggerContext,
  TabBar,
  TabBarItem,
  type TabBarProps,
  type TabBarItemProps,
  MoreSheet,
  type MoreSheetProps,
  type MoreSheetItem,
  type MoreSheetSection,
  WorkspaceSwitcher,
  WorkspaceMark,
  markRadius,
  type Workspace,
  type WorkspaceSwitcherProps,
  type WorkspaceSwitcherLabels,
  type WorkspaceMarkProps,
  NewDot,
  NewChip,
  type NewDotProps,
  type NewChipProps,
  NavListRow,
  type NavListRowProps,
  MoreSheetRow,
  type MoreSheetRowProps,
} from "./components/navigation";
export { useEdgeIndicator, type UseEdgeIndicatorOptions } from "./components/ui/use-edge-indicator";

// Plugins, estado y formularios generados (nav-motion 2026-09-29)
export {
  PluginCard,
  PluginCardSkeleton,
  PluginSheet,
  PluginStatus,
  PluginIconTile,
  type PluginCardProps,
  type PluginSheetProps,
  type PluginStatusValue,
  type PluginTone,
  type PluginNotice,
  type PluginPrimaryAction,
  type PluginCardAction,
} from "./components/ui/plugin-card";
export { StatusPill, type StatusPillProps, type StatusPillTone } from "./components/ui/status-pill";
export {
  SchemaForm,
  validateSchemaForm,
  isSchemaFieldVisible,
  SCHEMA_FORM_STRINGS,
  type SchemaFormProps,
  type SchemaFormSchema,
  type SchemaFormField,
  type SchemaFormGroup,
  type SchemaFormFieldLabels,
  type SchemaFormValue,
  type SchemaFormStrings,
  type SchemaFormCustomContext,
  type SchemaFormUnit,
} from "./components/ui/schema-form";
export { CollapsibleChevron } from "./components/ui/collapsible";
export { type SkeletonProps, type SkeletonAnimation } from "./components/ui/skeleton";
export { type BadgeProps, type BadgeCountProps } from "./components/ui/badge";

// Effect Components
export {
  ShimmerText,
  type ShimmerTextProps,
  GradientBorder,
  type GradientBorderProps,
} from "./components/effects";

// Analytics Components
export {
  StatCard,
  statCardVariants,
  BarChart,
  StackedBar,
  DataTable,
  HorizontalBar,
  EmptyState,
  TimeRangeSelector,
  AnalyticsSectionHeader,
  SparkLine,
  DonutChart,
  ProgressBar,
  Heatmap,
  Leaderboard,
  FunnelChart,
  ActivityFeed,
  AnimatedNumber,
} from "./components/analytics";
export type {
  StatCardProps,
  StatCardTrend,
  BarChartProps,
  BarChartItem,
  StackedBarProps,
  StackedBarSegment,
  DataTableProps,
  DataTableColumn,
  HorizontalBarProps,
  HorizontalBarItem,
  EmptyStateProps,
  EmptyStateAction,
  TimeRangeSelectorProps,
  TimeRangeOption,
  AnalyticsSectionHeaderProps,
  SparkLineProps,
  DonutChartProps,
  DonutSegment,
  ProgressBarProps,
  HeatmapProps,
  HeatmapCell,
  LeaderboardProps,
  LeaderboardItem,
  FunnelChartProps,
  FunnelStep,
  ActivityFeedProps,
  ActivityFeedItem,
  AnimatedNumberProps,
} from "./components/analytics";

// Utils
export { cn } from "./utils/cn";
export { getInitials, truncate, capitalize, toTitleCase } from "./utils/string";
export {
  getChannelBadgeVariant,
  getChannelIcon,
  getChannelDisplayName,
  getChannelColor,
  type ChannelType,
} from "./utils/channel";

// Email Templates
export {
  EmailLayout,
  InfoBox as EmailInfoBox,
  InfoBoxRow as EmailInfoBoxRow,
  ScopeList as EmailScopeList,
  NextStepCallout as EmailNextStepCallout,
  EmailButton,
  EmailHeading,
  EmailText,
  EmailDivider,
  TestBanner as EmailTestBanner,
  CotizacionFollowup,
  Factura,
  BienvenidaCliente,
  CierreProyecto,
  DevEntrega,
  ReminderPago,
  EnvioContrato,
  PersonalNote,
  renderEmail,
  renderEmailPlainText,
  emailColors,
  cofoundyInfo,
} from "./components/email";
export type {
  EmailLayoutProps,
  InfoBoxRowProps as EmailInfoBoxRowProps,
  InfoBoxRowItem as EmailInfoBoxRowItem,
  ScopeListProps as EmailScopeListProps,
  NextStepCalloutProps as EmailNextStepCalloutProps,
  EmailButtonProps,
  EmailHeadingProps,
  EmailTextProps,
  TestBannerProps as EmailTestBannerProps,
  CotizacionFollowupProps,
  FacturaProps,
  BienvenidaClienteProps,
  CierreProyectoProps,
  DevEntregaProps,
  ReminderPagoProps,
  EnvioContratoProps,
  PersonalNoteProps,
} from "./components/email";

// Docs Components (ported 2026-05-13)
export {
  BuildProgress,
  ComparisonMatrix,
  DesignSystemPanel,
  InfoBox,
  InfoBoxRow,
  KPIBoard,
  MetadataCard,
  MoodBoard,
  NextStepCallout,
  PersonaCard,
  AuthorNote,
  ScopeList,
  TestimonialCard,
} from "./components/docs";
export type {
  BuildProgressProps,
  BuildStep,
  StepStatus,
  ComparisonMatrixProps,
  ComparisonRow,
  ComparisonOption,
  DesignSystemPanelProps,
  ColorToken,
  TypeToken,
  InfoBoxProps,
  InfoBoxRowProps,
  KPIBoardProps,
  KPI,
  MetadataCardProps,
  MetadataItem,
  MoodBoardProps,
  MoodBoardItem,
  NextStepCalloutProps,
  PersonaCardProps,
  AuthorNoteProps,
  ScopeListProps,
  ScopeItem,
  ScopeStatus,
  TestimonialCardProps,
} from "./components/docs";

// Analytics reveal bootstrap (viewport-triggered animations)
export { revealOnScrollScript } from "./scripts/reveal-on-scroll";

// Atelier registry — 9-component allowlist consumed by docs-ai MDX provider.
// Per ceo-agent Q1=B: individual Zod schemas are NOT named-exported; access
// via `ATELIER_COMPONENTS[name].schema` instead.
export { ATELIER_COMPONENTS } from "./lib/atelier-registry";
export type { AtelierEntry, AtelierComponentName } from "./lib/atelier-registry";

// ClientPortalPanel — slot-composable client dashboard (2026-05-18, T-003)
export {
  ClientPortalPanel,
  ClientPortalPanelRoot,
  ClientPortalHero,
  ClientPortalPhase,
  ClientPortalLiveSites,
  ClientPortalBrand,
  ClientPortalStrategy,
  ClientPortalConcepts,
  ClientPortalBuild,
  ClientPortalPayments,
  ClientPortalActivity,
  ClientPortalTeam,
} from "./components/docs";
export type {
  ClientPortalPanelRootProps,
  PortalHeroProps,
  PortalPhaseProps,
  PortalLiveSitesProps,
  PortalBrandProps,
  PortalStrategyProps,
  PortalConceptsProps,
  PortalBuildProps,
  PortalPaymentsProps,
  PortalActivityProps,
  PortalTeamProps,
  PhaseKey,
  PhaseNode,
  LiveSiteEntry,
  PaletteChip,
  TypeSpecimen,
  PersonaEntry,
  ConceptEntry,
  RepoEntry,
  BuildStats,
  ArtifactRef,
  PaymentState,
  ActivityEntry,
  TeamMember,
} from "./components/docs";

// ClientPortalPanel v2 (library extension, 2026-05-19) — 10 new slots
export {
  ClientPortalApprovals,
  ClientPortalDocuments,
  ClientPortalMeetings,
  ClientPortalTasks,
  ClientPortalMilestones,
  ClientPortalGuides,
  ClientPortalDownloads,
  ClientPortalAccessRegistry,
  ClientPortalOnboardingChecklist,
  ClientPortalScheduleCTA,
} from "./components/docs";
export type {
  PortalApprovalsProps,
  ApprovalItem,
  ApprovalStatus,
  PortalDocumentsProps,
  DocumentItem,
  DocumentType,
  PortalMeetingsProps,
  MeetingItem,
  MeetingAttendee,
  PortalTasksProps,
  TaskItem,
  TaskColumn,
  PortalMilestonesProps,
  MilestoneItem,
  MilestoneStatus,
  PortalGuidesProps,
  GuideItem,
  GuideKind,
  PortalDownloadsProps,
  DownloadItem,
  PortalAccessRegistryProps,
  AccessEntry,
  AccessStatus,
  PortalOnboardingChecklistProps,
  ChecklistItem,
  ChecklistStatus,
  ChecklistOwner,
  PortalScheduleCTAProps,
  ScheduleFallback,
} from "./components/docs";

// CommandPalette — generalized vault/search palette (2026-05-20)
export {
  CommandPalette,
  CommandPaletteTrigger,
  useCommandPaletteHotkeys,
} from "./components/command-palette/CommandPalette";
export type {
  CommandPaletteProps,
  CommandPaletteTriggerProps,
  SearchHit,
  SearchResponse,
  SearchFn,
  DocRole,
  RecentDoc,
  RecentSearch,
  EmptyAction,
} from "./components/command-palette/CommandPalette";

// LinkPreview — wikilink hover popover (2026-05-20)
// docs.cofoundy.dev: vault navigation without full-page repaint.
// Provider mounts once around the doc content tree; same-origin anchors
// with `data-link-preview` opt in via event delegation.
export { LinkPreviewProvider } from "./components/docs/link-preview";
export type {
  PreviewData,
  PreviewResult,
  GetPreview,
  FetchPreview,
  LinkPreviewVariant,
  LinkPreviewProviderProps,
} from "./components/docs/link-preview";

// Motion — closed-form springs (tokens: --cf-spring-*; regenerate with npm run gen:springs)
export {
  SPRINGS,
  springAt,
  springOvershoot,
  springSettleTime,
  springToCSSLinear,
  springTrack,
  springTrackLoop,
  springTransition,
} from "./lib/spring";
export type { SpringParams, SpringName, SpringChange } from "./lib/spring";
