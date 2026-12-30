import type * as THREE from "three";
import type { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { PortalBoardExitEvaluation } from "../engine/realmEngine";
import type { BoardArenaRig } from "../three/arenaBuilder";
import type { VFXPool } from "../three/combatAnimator";
import type {
	ArticulatedPieceRig,
	FirstPersonViewmodelRig,
} from "../three/pieceModels";
import type { MultiversalPocketWatchRig } from "../three/pocketWatchBuilder";
import type { SubterraneanRealmsRig } from "../three/realmBuilder";
import type { UniversityOfficeRig } from "../three/universityOfficeBuilder";
import type { BystanderPhysics, CameraPreset } from "./appCamera";
import type {
	AcademicColloquiumState,
	ActiveInterventionState,
	CausalCollapseResolution,
	ChessPiece,
	Faction,
	FighterAction,
	FighterRuntime,
	GamePhase,
	MoveOption,
	MultiverseState,
	RealmEnemySentinel,
	RealmId,
	RealmPortalNode,
	RealmTemporalEcho,
	TimelineSnapshot,
} from "./game";

export interface AppSimState {
	phase: GamePhase;
	phaseTimer: number;
	introShotIndex: number;
	combatCameraMode: "first_person" | "side_arena";
	currentDutchRoll: number;
	turnFaction: Faction;
	turnNumber: number;
	gameMode: "vs_ai" | "pvp";
	cameraPreset: CameraPreset;
	activeSliceW: number;
	activeSliceZ: number;
	targetMoveW: number;
	targetMoveZ: number;
	pieces: ChessPiece[];
	multiverse: MultiverseState;
	autoConvergeToPrimeAfterDuel: boolean;
	activeCollapseResolution: CausalCollapseResolution[] | null;
	collapseDoomedRigs: ArticulatedPieceRig[];
	selectedPieceId: string | null;
	validMoves: MoveOption[];
	pendingMove: MoveOption | null;
	isExhibitionDuel: boolean;
	exhibitionTempRigs: ArticulatedPieceRig[];
	attackerRuntime: FighterRuntime | null;
	defenderRuntime: FighterRuntime | null;
	prevAtkAction: FighterAction;
	prevDefAction: FighterAction;
	bystanders: Map<string, BystanderPhysics>;
	duelCenterWorld: THREE.Vector3;
	duelInRealm: boolean;
	duelOnWatch: boolean;
	duelIsAcademicDebate: boolean;
	academicColloquium: AcademicColloquiumState | null;
	horologiumSweepTimer: number;
	activeSentinelId: string | null;
	fightTimer: number;
	cameraShake: number;
	hitstopTimer: number;
	slowMoTimer: number;
	activeIntervention: ActiveInterventionState | null;
	autoPlayDemo: boolean;
	demoBoardTimer: number;
	demoCameraTimer: number;
	demoMovesWithoutCapture: number;
	demoPendingDecision: { piece: ChessPiece; move: MoveOption } | null;
	timelineSnapshots: TimelineSnapshot[];
	timelineBranchCount: number;
	keysHeld: Record<string, boolean>;
	pieceRigs: Map<string, ArticulatedPieceRig>;
	firstPersonRig: FirstPersonViewmodelRig | null;
	fpMountGroup: THREE.Group | null;
	arenaRig: BoardArenaRig | null;
	realmsRig: SubterraneanRealmsRig | null;
	pocketWatchRig: MultiversalPocketWatchRig | null;
	universityOfficeRig: UniversityOfficeRig | null;
	imminentParadoxWarning: boolean;
	vfxPool: VFXPool | null;
	controls: OrbitControls | null;
	currentLookAt: THREE.Vector3;
	realm: {
		travelerPieceId: string | null;
		entryGatewayId: string;
		currentRealmId: RealmId;
		localPos: THREE.Vector3;
		velocity: THREE.Vector3;
		yaw: number;
		isParityInverted: boolean;
		crucibleAnvilClaimed: boolean;
		echoes: RealmTemporalEcho[];
		sentinels: RealmEnemySentinel[];
		nearbyPortal: RealmPortalNode | null;
		nearbyPortalEval: PortalBoardExitEvaluation | null;
		steerTargetPortalId: string | null;
		portalCooldownSec: number;
		hazardCooldownSec: number;
		attackAnimTimerSec: number;
		dashTimerSec: number;
		ascentTargetCoord: {
			row: number;
			col: number;
			z: number;
			w: number;
		} | null;
		ascentTargetEnemy: ChessPiece | null;
		ascentPortalName: string;
		ascentTargetTimelineId: string | null;
	};
	uniPlayer: {
		worldX: number;
		worldZ: number;
		yaw: number;
		targetX: number | null;
		targetZ: number | null;
		pendingUniInteract: string | null;
		pendingInteractX: number | null;
		pendingInteractZ: number | null;
	};
	uniCar: {
		worldX: number;
		worldZ: number;
		yaw: number;
		speed: number;
		isDriving: boolean;
	};
	uniTransit: {
		isRiding: boolean;
		destinationStationId: string | null;
		transitTimer: number;
		startX: number;
		startZ: number;
		rideDurationSec: number;
	};
	mouseLook: {
		isDragging: boolean;
		freeLookActive: boolean;
		lastPointerX: number;
		lastPointerY: number;
		uniCamYaw: number;
		uniCamPitch: number;
		uniCamDistance: number;
		uniFirstPerson: boolean;
		fightLookYaw: number;
		fightLookPitch: number;
		fightCamDistOffset: number;
		realmCamYawOffset: number;
		realmCamPitch: number;
		realmCamDistance: number;
	};
}
