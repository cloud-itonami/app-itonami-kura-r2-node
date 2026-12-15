import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StorageNode } from './StorageNode.js';
import type { FailureDomain } from './FailureDomain.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ShardPlacement {
  export type PropertyKeys =
    | 'assignedNode'
    | 'createdAt'
    | 'domainId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'placementId'
    | 'placementTimestamp'
    | 'replicationFactor'
    | 'shardIndex'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly domainContainingShard: $SingleLinkAccessor<FailureDomain>;
    readonly shardsOnNode: StorageNode.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssignedNode'
     */
    readonly assignedNode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DomainId'
     */
    readonly domainId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlacementId'
     */
    readonly placementId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PlacementTimestamp'
     */
    readonly placementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReplicationFactor'
     */
    readonly replicationFactor: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShardIndex'
     */
    readonly shardIndex: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ShardPlacement, ShardPlacement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShardPlacement.Props = keyof ShardPlacement.Props,
  > = $Osdk.Instance<ShardPlacement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ShardPlacement.Props = keyof ShardPlacement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ShardPlacement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ShardPlacement';
  primaryKeyApiName: 'placementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ShardPlacement.ObjectSet;
    props: ShardPlacement.Props;
    linksType: ShardPlacement.Links;
    strictProps: ShardPlacement.StrictProps;
    requiredProps: 'placementId';
    apiName: 'ShardPlacement';
    description: 'A record mapping a logical shard to a physical storage node, enforcing the n=26 / tolerance-7 layout across 4 failure domains.';
    displayName: 'Shard Placement';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      domainContainingShard: $ObjectMetadata.Link<FailureDomain, false>;
      shardsOnNode: $ObjectMetadata.Link<StorageNode, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'placementId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssignedNode'
       */
      assignedNode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainId'
       */
      domainId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlacementId'
       */
      placementId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlacementTimestamp'
       */
      placementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReplicationFactor'
       */
      replicationFactor: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShardIndex'
       */
      shardIndex: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ShardPlacement';
    status: 'ACTIVE';
    titleProperty: 'placementId';
    type: 'object';
    visibility: undefined;
  };
}

export const ShardPlacement = {
  type: 'object',
  apiName: 'ShardPlacement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'placementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ShardPlacement',
  },
} satisfies ShardPlacement & { internalDoNotUseMetadata: { rid: string } } as ShardPlacement;
