export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-r2-node" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-r2-node-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurar2node" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraR2Node" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura R2 Storage Node" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a kura storage node whose disk is an R2 bucket, covering node registration, shard placement, durability runs, failure domains, and node descriptors." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kuraR2NodeToRepositoryAnchor",
    "fromObject": "StorageNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kuraR2NodeToCanonicalParent",
    "fromObject": "StorageNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/kura-r2-node-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StorageNode": "entityId",
  "ShardPlacement": "entityId",
  "DurabilityRun": "entityId",
  "FailureDomain": "entityId",
  "NodeDescriptor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-storage-node": {
    "objectType": "StorageNode",
    "primaryKey": "entityId"
  },
  "initiate-durability-run": {
    "objectType": "DurabilityRun",
    "primaryKey": "entityId"
  },
  "publish-node-descriptor": {
    "objectType": "NodeDescriptor",
    "primaryKey": "entityId"
  },
  "rotate-node-token": {
    "objectType": "StorageNode",
    "primaryKey": "entityId"
  },
  "assign-shard-placement": {
    "objectType": "ShardPlacement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
