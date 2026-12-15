import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StorageNode } from './StorageNode.js';
import type { ShardPlacement } from './ShardPlacement.js';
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

export namespace FailureDomain {
  export type PropertyKeys =
    | 'createdAt'
    | 'domainId'
    | 'domainLabel'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'nodeCount'
    | 'nodeId'
    | 'tolerance'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly domainOfNode: $SingleLinkAccessor<StorageNode>;
    readonly shardPlacements: ShardPlacement.ObjectSet;
  }

  export interface Props {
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
    readonly domainId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DomainLabel'
     */
    readonly domainLabel: $PropType['string'] | undefined;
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
     *   display name: 'NodeCount'
     */
    readonly nodeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Tolerance'
     */
    readonly tolerance: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FailureDomain, FailureDomain.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FailureDomain.Props = keyof FailureDomain.Props,
  > = $Osdk.Instance<FailureDomain, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FailureDomain.Props = keyof FailureDomain.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FailureDomain extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FailureDomain';
  primaryKeyApiName: 'domainId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FailureDomain.ObjectSet;
    props: FailureDomain.Props;
    linksType: FailureDomain.Links;
    strictProps: FailureDomain.StrictProps;
    requiredProps: 'domainId';
    apiName: 'FailureDomain';
    description: 'A logical grouping of storage nodes that share a common failure mode; the fleet requires 4 domains × tolerance 7 ≥ 26 nodes.';
    displayName: 'Failure Domain';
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
      domainOfNode: $ObjectMetadata.Link<StorageNode, false>;
      shardPlacements: $ObjectMetadata.Link<ShardPlacement, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'domainId';
    primaryKeyType: 'string';
    properties: {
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
      domainId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DomainLabel'
       */
      domainLabel: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'NodeCount'
       */
      nodeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Tolerance'
       */
      tolerance: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FailureDomain';
    status: 'ACTIVE';
    titleProperty: 'domainId';
    type: 'object';
    visibility: undefined;
  };
}

export const FailureDomain = {
  type: 'object',
  apiName: 'FailureDomain',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'domainId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FailureDomain',
  },
} satisfies FailureDomain & { internalDoNotUseMetadata: { rid: string } } as FailureDomain;
