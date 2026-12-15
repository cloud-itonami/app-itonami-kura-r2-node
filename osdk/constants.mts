export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kura-r2-node" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-r2-node-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kurar2node" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKuraR2Node" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kura R2 Storage Node" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a kura storage node whose disk is an R2 bucket, covering node registration, shard placement, token-gated HTTP serving, and fleet failure-domain topology." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kura-r2-node-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StorageNode": "nodeId",
  "ShardPlacement": "placementId",
  "FailureDomain": "domainId",
  "NodeDescriptor": "descriptorId",
  "DurabilityRun": "runId"
} as const;
export const ACTION_BINDINGS = {
  "register-storage-node": {
    "objectType": "StorageNode",
    "primaryKey": "nodeId"
  },
  "assign-shard-placement": {
    "objectType": "ShardPlacement",
    "primaryKey": "placementId"
  },
  "initiate-durability-run": {
    "objectType": "DurabilityRun",
    "primaryKey": "runId"
  },
  "publish-node-descriptor": {
    "objectType": "NodeDescriptor",
    "primaryKey": "descriptorId"
  },
  "rotate-node-token": {
    "objectType": "StorageNode",
    "primaryKey": "nodeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
