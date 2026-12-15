import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kura-r2-node under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStorageNode = defineObject({
  apiName: "StorageNode",
  displayName: "Storage Node",
  pluralDisplayName: "Storage Nodes",
  description: "A kura storage node instance — either a physical machine (e.g. Mac mini in Fukuoka) or a Cloudflare Worker backed by an R2 bucket.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    hostname: str(),
    failureDomain: str(),
    isWorkerBacked: bool(),
    lastHeartbeat: ts(),
    nodeTokenHash: str(),
    placementId: str(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShardPlacement = defineObject({
  apiName: "ShardPlacement",
  displayName: "Shard Placement",
  pluralDisplayName: "Shard Placements",
  description: "A record mapping a logical shard to a physical storage node, enforcing the n=26 / tolerance-7 layout across 4 failure domains.",
  primaryKeyPropertyApiName: "placementId",
  titlePropertyApiName: "placementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    placementId: str(),
    shardIndex: int(),
    assignedNode: str(),
    replicationFactor: int(),
    placementTimestamp: ts(),
    domainId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFailureDomain = defineObject({
  apiName: "FailureDomain",
  displayName: "Failure Domain",
  pluralDisplayName: "Failure Domains",
  description: "A logical grouping of storage nodes that share a common failure mode; the fleet requires 4 domains × tolerance 7 ≥ 26 nodes.",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  implementsInterfaces: interfaceMapping,
  properties: {
    domainId: str(),
    domainLabel: str(),
    tolerance: int(),
    nodeCount: int(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNodeDescriptor = defineObject({
  apiName: "NodeDescriptor",
  displayName: "Node Descriptor",
  pluralDisplayName: "Node Descriptors",
  description: "The public descriptor document served at /descriptor without authentication, advertising node capabilities and endpoint.",
  primaryKeyPropertyApiName: "descriptorId",
  titlePropertyApiName: "descriptorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    descriptorId: str(),
    protocolVersion: str(),
    endpointUrl: str(),
    advertisedAt: ts(),
    isReachable: bool(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurabilityRun = defineObject({
  apiName: "DurabilityRun",
  displayName: "Durability Run",
  pluralDisplayName: "Durability Runs",
  description: "A scheduled or ad-hoc durability verification pass that reads shards from R2 and validates checksums across the fleet.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    startedAt: ts(),
    completedAt: ts(),
    shardsVerified: int(),
    shardsCorrupted: int(),
    runStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeAssignedToDomain = defineLink({
  apiName: "nodeAssignedToDomain",
  one: {
    object: objStorageNode,
    metadata: {
      apiName: "nodesInDomain",
      displayName: "nodesInDomain",
      pluralDisplayName: "nodesInDomain",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFailureDomain,
    metadata: {
      apiName: "domainOfNode",
      displayName: "domainOfNode",
      pluralDisplayName: "domainOfNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkShardPlacedOnNode = defineLink({
  apiName: "shardPlacedOnNode",
  one: {
    object: objShardPlacement,
    metadata: {
      apiName: "shardsOnNode",
      displayName: "shardsOnNode",
      pluralDisplayName: "shardsOnNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageNode,
    metadata: {
      apiName: "nodeHoldingShard",
      displayName: "nodeHoldingShard",
      pluralDisplayName: "nodeHoldingShard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "placementId",
});

export const linkNodeAdvertisesDescriptor = defineLink({
  apiName: "nodeAdvertisesDescriptor",
  one: {
    object: objStorageNode,
    metadata: {
      apiName: "descriptors",
      displayName: "descriptors",
      pluralDisplayName: "descriptors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNodeDescriptor,
    metadata: {
      apiName: "advertisingNode",
      displayName: "advertisingNode",
      pluralDisplayName: "advertisingNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkDurabilityRunCoversNode = defineLink({
  apiName: "durabilityRunCoversNode",
  one: {
    object: objDurabilityRun,
    metadata: {
      apiName: "nodesCovered",
      displayName: "nodesCovered",
      pluralDisplayName: "nodesCovered",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageNode,
    metadata: {
      apiName: "runsCoveringNode",
      displayName: "runsCoveringNode",
      pluralDisplayName: "runsCoveringNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkDomainContainsShard = defineLink({
  apiName: "domainContainsShard",
  one: {
    object: objFailureDomain,
    metadata: {
      apiName: "shardPlacements",
      displayName: "shardPlacements",
      pluralDisplayName: "shardPlacements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShardPlacement,
    metadata: {
      apiName: "domainContainingShard",
      displayName: "domainContainingShard",
      pluralDisplayName: "domainContainingShard",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "domainId",
});

export const actionRegisterStorageNode = defineCreateObjectAction({
  objectType: objStorageNode,
  apiName: "register-storage-node",
  displayName: "Register Storage Node",
  description: "Register a new storage node (physical or Worker-backed) into the fleet, assigning it to a failure domain and generating its bearer token.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    hostname: reqStr(),
    failureDomain: reqStr(),
    isWorkerBacked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignShardPlacement = defineCreateObjectAction({
  objectType: objShardPlacement,
  apiName: "assign-shard-placement",
  displayName: "Assign Shard Placement",
  description: "Assign a logical shard to a storage node, enforcing the n=26 / tolerance-7 layout across failure domains.",
  status: "active",
  parameterConfiguration: {
    placementId: reqStr(),
    shardIndex: reqInt(),
    assignedNode: reqStr(),
    replicationFactor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateDurabilityRun = defineCreateObjectAction({
  objectType: objDurabilityRun,
  apiName: "initiate-durability-run",
  displayName: "Initiate Durability Run",
  description: "Start a durability verification pass that reads shards from R2 and validates checksums across the fleet.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    shardsVerified: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishNodeDescriptor = defineCreateObjectAction({
  objectType: objNodeDescriptor,
  apiName: "publish-node-descriptor",
  displayName: "Publish Node Descriptor",
  description: "Publish or refresh the public descriptor document served at /descriptor for a storage node.",
  status: "active",
  parameterConfiguration: {
    descriptorId: reqStr(),
    protocolVersion: reqStr(),
    endpointUrl: reqStr(),
    advertisedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateNodeToken = defineCreateObjectAction({
  objectType: objStorageNode,
  apiName: "rotate-node-token",
  displayName: "Rotate Node Token",
  description: "Rotate the bearer token secret for a storage node, invalidating the previous token and returning 503 until the new one is set.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    hostname: reqStr(),
    failureDomain: reqStr(),
    isWorkerBacked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
