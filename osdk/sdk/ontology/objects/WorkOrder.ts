import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceRequest } from './ServiceRequest.js';
import type { RoboticsTask } from './RoboticsTask.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace WorkOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedHours'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorVerdict'
    | 'materialBudget'
    | 'requestId'
    | 'status'
    | 'updatedAt'
    | 'validationDigest'
    | 'workOrderId';

  export interface Links {
    readonly assignedRoboticsTasks: RoboticsTask.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly originatingRequest: $SingleLinkAccessor<ServiceRequest>;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedHours'
     */
    readonly estimatedHours: $PropType['double'] | undefined;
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
     *   display name: 'GovernorVerdict'
     */
    readonly governorVerdict: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialBudget'
     */
    readonly materialBudget: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WorkOrderId'
     */
    readonly workOrderId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkOrder, WorkOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkOrder.Props = keyof WorkOrder.Props,
  > = $Osdk.Instance<WorkOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkOrder.Props = keyof WorkOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkOrder';
  primaryKeyApiName: 'workOrderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkOrder.ObjectSet;
    props: WorkOrder.Props;
    linksType: WorkOrder.Links;
    strictProps: WorkOrder.StrictProps;
    requiredProps: 'workOrderId';
    apiName: 'WorkOrder';
    description: 'An approved work order derived from a service request, governing the actor pipeline from intake through commit or hold.';
    displayName: 'Work Order';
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
      assignedRoboticsTasks: $ObjectMetadata.Link<RoboticsTask, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      originatingRequest: $ObjectMetadata.Link<ServiceRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'workOrderId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedHours'
       */
      estimatedHours: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GovernorVerdict'
       */
      governorVerdict: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialBudget'
       */
      materialBudget: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WorkOrderId'
       */
      workOrderId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.WorkOrder';
    status: 'ACTIVE';
    titleProperty: 'workOrderId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkOrder = {
  type: 'object',
  apiName: 'WorkOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'workOrderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkOrder',
  },
} satisfies WorkOrder & { internalDoNotUseMetadata: { rid: string } } as WorkOrder;
