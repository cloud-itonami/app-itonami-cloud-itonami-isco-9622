import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RoboticsTask } from './RoboticsTask.js';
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

export namespace MaterialHandlingRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'handledAt'
    | 'handlingId'
    | 'materialType'
    | 'robotTaskId'
    | 'safetyCheckPassed'
    | 'taskId'
    | 'updatedAt'
    | 'validationDigest'
    | 'weightKg';

  export interface Links {
    readonly sourceRoboticsTask: $SingleLinkAccessor<RoboticsTask>;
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
     *   display name: 'HandledAt'
     */
    readonly handledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HandlingId'
     */
    readonly handlingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MaterialType'
     */
    readonly materialType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotTaskId'
     */
    readonly robotTaskId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyCheckPassed'
     */
    readonly safetyCheckPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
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
     *   display name: 'WeightKg'
     */
    readonly weightKg: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MaterialHandlingRecord, MaterialHandlingRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialHandlingRecord.Props = keyof MaterialHandlingRecord.Props,
  > = $Osdk.Instance<MaterialHandlingRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MaterialHandlingRecord.Props = keyof MaterialHandlingRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MaterialHandlingRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MaterialHandlingRecord';
  primaryKeyApiName: 'handlingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MaterialHandlingRecord.ObjectSet;
    props: MaterialHandlingRecord.Props;
    linksType: MaterialHandlingRecord.Links;
    strictProps: MaterialHandlingRecord.StrictProps;
    requiredProps: 'handlingId';
    apiName: 'MaterialHandlingRecord';
    description: 'A record of physical material movement performed by the repair-support robot under governor supervision.';
    displayName: 'Material Handling Record';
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
      sourceRoboticsTask: $ObjectMetadata.Link<RoboticsTask, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'handlingId';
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
       *   display name: 'HandledAt'
       */
      handledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HandlingId'
       */
      handlingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialType'
       */
      materialType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotTaskId'
       */
      robotTaskId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyCheckPassed'
       */
      safetyCheckPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WeightKg'
       */
      weightKg: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.MaterialHandlingRecord';
    status: 'ACTIVE';
    titleProperty: 'handlingId';
    type: 'object';
    visibility: undefined;
  };
}

export const MaterialHandlingRecord = {
  type: 'object',
  apiName: 'MaterialHandlingRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'handlingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MaterialHandlingRecord',
  },
} satisfies MaterialHandlingRecord & { internalDoNotUseMetadata: { rid: string } } as MaterialHandlingRecord;
