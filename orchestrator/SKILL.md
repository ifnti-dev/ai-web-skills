---
name: orchestrator
description: Coordinates multi-skill workflows, verifies output integrity at every step, isolates parallel failures, and produces a standardized diagnostic audit report. Use when a task chains 2 or more skills, requires workflow monitoring, or needs a post-execution failure report.
---

# Skill Orchestrator 

Coordinate multi-skill workflows, verify output integrity at every step, and produce a standardized diagnostic audit report detailing successes, failures, and root causes.

## When to Use
- **Multi-Skill Tasks:** Any request requiring two or more skills to be chained or combined.
- **Workflow Monitoring:** When the user asks to audit, verify, or track the execution status of invoked skills.
- **Failure Diagnosis:** When a post-execution report is needed to explain why a skill failed, retried, or skipped.

## Workflow Steps

### 1. Plan the Execution Pipeline
- Break the user request down into discrete sub-tasks.
- Map each sub-task to the exact available skill required.
- Identify dependencies (sequential vs. parallel execution) and define clear **Success Criteria** for each skill before invoking it.

### 2. Execute and Monitor Each Skill
- Invoke each target skill according to its specific instructions and required parameters.
- Track the lifecycle state of each invocation:
  - `Planned`: Selected for the workflow.
  - `Executed`: Invoked with concrete inputs.
  - `Verified`: Output inspected against the Success Criteria defined in Step 1.

### 3. Verify Output Quality & Handle Errors
- **Do Not Assume Success:** Never mark a skill as successful solely because it returned without a crash. Inspect the actual payload, file, or data structure to ensure it satisfies downstream dependencies.
- **Retry Limit (Anti-Loop):** If a skill fails or produces incomplete output, you may attempt **at most 1 retry** with adjusted parameters. Record whether verification succeeded on the `1st run` or after `1 retry`.
- **Parallel Branch Isolation:** When executing independent branches in parallel, if one branch fails, allow healthy parallel branches to complete normally and only mark downstream steps that depend on the failed branch as `Blocked`.
- **Failure Handling:** If the retry fails (or is not applicable):
  - Log the exact error message, missing resource, or constraint violation.
  - Decide whether to apply a fallback skill or halt dependent downstream steps.

### 4. Generate the Standardized Audit Report
At the very end of the response, always append the following structured report (using clean formatting without em-dashes):

---
### Skill Execution Audit Report
- **Overall Status:** [Success | Partial Success | Failed]
- **Skills Invoked:** [Total Count] ([Succeeded Count] Succeeded, [Failed/Blocked Count] Failed/Blocked)

| Skill Name | Status | Attempt | Output / Symptom | Root Cause & Recommended Fix |
| :--- | :--- | :--- | :--- | :--- |
| `skill-name-1` | Verified | 1st run | Brief summary of verified output | N/A |
| `skill-name-2` | Verified | 1 retry | Brief summary of verified output after parameter adjustment | **Cause:** Initial parameter mismatch. **Fix:** Adjusted input parameter on retry. |
| `skill-name-3` | Failed | 1st run | Exact error or missing artifact | **Cause:** Why it failed. **Fix:** Concrete action for retry. |
| `skill-name-4` | Blocked | N/A | Skipped due to upstream failure | **Cause:** Blocked by `skill-name-3`. **Fix:** Resolve upstream error first. |
---

## Gotchas
- **Silent Failures:** A skill may output text claiming "Done" while omitting a required file or variable. Always verify the actual artifact exists before marking `Verified`.
- **Cascading Failures:** If Skill A fails and Skill B depends on Skill A, mark Skill B as `Blocked` rather than blaming Skill B's internal logic.
- **No Phantom Skills:** Only orchestrate skills that actually exist in your environment. Never invent or hallucinate unavailable tools.