export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7214" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-721-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.steelerectioncoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7214" as const;
export const ONTOLOGY_DISPLAY_NAME = "Structural Steel Erection Crew Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a job-site scheduling and logistics coordination robot that manages work-record logging, crew and crane scheduling, safety-concern flagging, and structural-steel-materials order coordinat" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/steel-erection-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "JobSite": "entityId",
  "CrewSchedule": "entityId",
  "CraneAssignment": "entityId",
  "SafetyConcern": "entityId",
  "MaterialOrder": "entityId",
  "WorkRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-job-site": {
    "objectType": "JobSite",
    "primaryKey": "entityId"
  },
  "schedule-crew": {
    "objectType": "CrewSchedule",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "coordinate-material-order": {
    "objectType": "MaterialOrder",
    "primaryKey": "entityId"
  },
  "log-work-record": {
    "objectType": "WorkRecord",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
