export type FlowId = 'leadboost' | 'ayurgenix' | 'releasepilot' | 'sentinel'

export interface Flow {
  /** Screen-reader description of the whole loop. */
  aria: string
  /** The four stage names, shown one at a time as the only text on the cover. */
  stages: [string, string, string, string]
}

export const flows: Record<FlowId, Flow> = {
  leadboost: {
    aria: 'Animated: scattered business candidates are verified, qualified, and moved into the Mailer Agent queue.',
    stages: ['Discover', 'Verify', 'Qualify', 'Hand off'],
  },
  ayurgenix: {
    aria: 'Animated: a question lands in a field of documents, the nearest passages are retrieved and reranked, and a cited answer passes a confidence gate.',
    stages: ['Understand', 'Retrieve', 'Rerank', 'Answer'],
  },
  releasepilot: {
    aria: 'Animated: a browser journey runs, the screen and the stored record disagree, a person approves a fix, and the two then match.',
    stages: ['Verify', 'Diagnose', 'Approve', 'Recover'],
  },
  sentinel: {
    aria: 'Animated: network traffic is grouped into flows, one flow is flagged, and its explanation is drawn on demand.',
    stages: ['Capture', 'Aggregate', 'Classify', 'Explain'],
  },
}
