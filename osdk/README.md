<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kura-r2-node — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kura-r2-node-v1`
- **Display Name**: Kura R2 Storage Node
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kuraR2NodeToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kuraR2NodeToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `StorageNode` (PK: `entityId`) — A registered kura storage node reachable over the kura HTTP protocol, backed by an R2 bucket or physical hardware.
- `ShardPlacement` (PK: `entityId`) — A placement record mapping a shard to a specific storage node within a failure domain.
- `DurabilityRun` (PK: `entityId`) — An orchestrated durability verification pass across shards and nodes.
- `FailureDomain` (PK: `entityId`) — An isolation boundary grouping storage nodes that share a common failure mode.
- `NodeDescriptor` (PK: `entityId`) — A published descriptor containing metadata and capabilities for a storage node.
