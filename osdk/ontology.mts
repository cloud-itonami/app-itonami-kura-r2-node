import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objStorageNode = defineObject({
  apiName: "StorageNode",
  displayName: "Storage Node",
  pluralDisplayName: "Storage Nodes",
  description: "A registered kura storage node reachable over the kura HTTP protocol, backed by an R2 bucket or physical hardware.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeUrl: str(),
    nodeTokenHash: str(),
    isOnline: bool(),
    registeredAt: ts(),
    failureDomainId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShardPlacement = defineObject({
  apiName: "ShardPlacement",
  displayName: "Shard Placement",
  pluralDisplayName: "Shard Placements",
  description: "A placement record mapping a shard to a specific storage node within a failure domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shardId: str(),
    targetNodeId: str(),
    placementWeight: dbl(),
    isReplicated: bool(),
    placedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDurabilityRun = defineObject({
  apiName: "DurabilityRun",
  displayName: "Durability Run",
  pluralDisplayName: "Durability Runs",
  description: "An orchestrated durability verification pass across shards and nodes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runStatus: str(),
    shardsVerified: int(),
    shardsFailed: int(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFailureDomain = defineObject({
  apiName: "FailureDomain",
  displayName: "Failure Domain",
  pluralDisplayName: "Failure Domains",
  description: "An isolation boundary grouping storage nodes that share a common failure mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainLabel: str(),
    tolerance: int(),
    nodeCount: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNodeDescriptor = defineObject({
  apiName: "NodeDescriptor",
  displayName: "Node Descriptor",
  pluralDisplayName: "Node Descriptors",
  description: "A published descriptor containing metadata and capabilities for a storage node.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    descriptorVersion: int(),
    protocolVersion: str(),
    capacityBytes: int(),
    publishedAt: ts(),
    isCurrent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkNodeBelongsToFailureDomain = defineLink({
  apiName: "nodeBelongsToFailureDomain",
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
      apiName: "failureDomain",
      displayName: "failureDomain",
      pluralDisplayName: "failureDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShardPlacedOnNode = defineLink({
  apiName: "shardPlacedOnNode",
  one: {
    object: objShardPlacement,
    metadata: {
      apiName: "placementsOnNode",
      displayName: "placementsOnNode",
      pluralDisplayName: "placementsOnNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageNode,
    metadata: {
      apiName: "placedOnNode",
      displayName: "placedOnNode",
      pluralDisplayName: "placedOnNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDurabilityRunCoversShard = defineLink({
  apiName: "durabilityRunCoversShard",
  one: {
    object: objDurabilityRun,
    metadata: {
      apiName: "shardsCovered",
      displayName: "shardsCovered",
      pluralDisplayName: "shardsCovered",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShardPlacement,
    metadata: {
      apiName: "coveredByRun",
      displayName: "coveredByRun",
      pluralDisplayName: "coveredByRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkNodeDescriptorForNode = defineLink({
  apiName: "nodeDescriptorForNode",
  one: {
    object: objNodeDescriptor,
    metadata: {
      apiName: "descriptorsForNode",
      displayName: "descriptorsForNode",
      pluralDisplayName: "descriptorsForNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageNode,
    metadata: {
      apiName: "describedNode",
      displayName: "describedNode",
      pluralDisplayName: "describedNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kuraR2NodeToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kuraR2NodeGovernedRecords",
      displayName: "kuraR2NodeGovernedRecords",
      pluralDisplayName: "kuraR2NodeGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageNode,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kuraR2NodeToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kuraR2NodeDomainItems",
      displayName: "kuraR2NodeDomainItems",
      pluralDisplayName: "kuraR2NodeDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterStorageNode = defineCreateObjectAction({
  objectType: objStorageNode,
  apiName: "register-storage-node",
  displayName: "Register Storage Node",
  description: "Registers a new kura storage node into the fleet with its URL, token hash, and failure domain assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeUrl: reqStr(),
    nodeTokenHash: reqStr(),
    isOnline: reqBool(),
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
  description: "Starts a durability verification pass across all shards assigned to the fleet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runStatus: reqStr(),
    shardsVerified: reqInt(),
    shardsFailed: reqInt(),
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
  description: "Publishes or updates the descriptor for a storage node, advertising its capabilities and protocol version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    descriptorVersion: reqInt(),
    protocolVersion: reqStr(),
    capacityBytes: reqInt(),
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
  description: "Invalidates the current bearer token and issues a new one for a storage node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeUrl: reqStr(),
    nodeTokenHash: reqStr(),
    isOnline: reqBool(),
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
  description: "Assigns a shard to a specific storage node within a failure domain according to the target layout.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    shardId: reqStr(),
    targetNodeId: reqStr(),
    placementWeight: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
