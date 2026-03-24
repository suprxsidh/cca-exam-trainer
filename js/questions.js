const QUESTIONS_DATA = {
  "domains": [
    {
      "id": 1,
      "name": "Agentic Architecture & Orchestration",
      "weight": 27,
      "questions": [
        {
          "id": "D1Q1",
          "domain": 1,
          "scenario": "You are designing a multi-agent system where Claude Code acts as a coordinator for specialized sub-agents. The main agent needs to delegate tasks to three specialized agents: CodeReviewAgent, TestingAgent, and DocumentationAgent.",
          "question": "Which orchestration pattern best fits this scenario, and what is the primary mechanism for the main agent to signal that sub-agents should take over?",
          "options": [
            "Hub-and-spoke: Main agent uses stop_reason='tool_use' to invoke sub-agent tools",
            "Pipeline: Agents process sequentially using stop_reason='end_turn'",
            "Event-driven: Agents communicate via custom events",
            "Chain-of-thought: Sequential reasoning passes between agents"
          ],
          "correct": 0,
          "explanation": "Hub-and-spoke is the correct pattern where a central coordinator (hub) delegates to specialized agents (spokes). The main agent signals delegation through stop_reason='tool_use', which indicates Claude wants to use a tool - in this case, invoking a sub-agent's capabilities. The sub-agent then continues execution until it returns results."
        },
        {
          "id": "D1Q2",
          "domain": 1,
          "scenario": "Your Claude Code session is processing a complex refactoring task. You observe that Claude continues making tool calls without asking for user input.",
          "question": "What stop_reason value indicates this autonomous tool-use behavior, and when does Claude actually stop to wait for user input?",
          "options": [
            "stop_reason='end_turn' - Claude stops after every tool result",
            "stop_reason='tool_use' - Claude continues until it needs user input or exhausts its plan",
            "stop_reason='max_tokens' - Claude stops when output limit is reached",
            "stop_reason='timeout' - Claude stops after idle period"
          ],
          "correct": 1,
          "explanation": "stop_reason='tool_use' indicates Claude is in autonomous agentic mode, making sequential tool calls to execute its plan. Claude only stops and waits for user input when it returns stop_reason='end_turn', signaling it has completed its current thought and needs direction to continue."
        },
        {
          "id": "D1Q3",
          "domain": 1,
          "scenario": "You need to build a customer support system with Claude Code that handles tier-1 queries autonomously but escalates complex issues to human agents.",
          "question": "What is the recommended approach to implement this escalation behavior?",
          "options": [
            "Use tool_choice='forced' to always select the escalate tool",
            "Create a decision tool that checks complexity and returns escalation flag",
            "Always escalate if confidence < 100%",
            "Build two separate Claude Code instances"
          ],
          "correct": 1,
          "explanation": "The recommended approach is to create a decision/routing tool that can evaluate query complexity and return appropriate signals. Claude can then use this tool's output to determine whether to continue autonomous handling or trigger escalation. This pattern allows intelligent, context-aware routing based on runtime conditions."
        },
        {
          "id": "D1Q4",
          "domain": 1,
          "scenario": "You are designing an agent system where Claude Code should autonomously write code files without user confirmation for each file.",
          "question": "How do you configure Claude Code to operate in this autonomous mode?",
          "options": [
            "Set allow=[Write] in CLAUDE.md without confirmation flags",
            "Use tool_choice='any' to let Claude decide which tools to use",
            "Configure max_iterations=1000 in the API",
            "Set api_mode='autonomous'"
          ],
          "correct": 0,
          "explanation": "When Write tools are allowed (allow=[Write]) without requiring user confirmation, Claude operates autonomously and writes files directly. The tool_choice options (auto, any, forced) control which specific tool gets selected, not the confirmation behavior. The key is proper tool configuration in CLAUDE.md."
        },
        {
          "id": "D1Q5",
          "domain": 1,
          "scenario": "Your multi-agent system uses a supervisor agent that delegates to worker agents. One worker agent is failing consistently.",
          "question": "What pattern should the supervisor use to handle this failure and potentially retry or reassign?",
          "options": [
            "Direct retry with exponential backoff",
            "Use a retry_count tool to track failures and make routing decisions",
            "Fail the entire pipeline immediately",
            "Log the error and continue to next task"
          ],
          "correct": 1,
          "explanation": "The recommended pattern is to create a state-tracking mechanism (like a retry_count tool or counter in the agent's context) that tracks failure counts. The supervisor can then use this information to make routing decisions - retrying a few times, then reassigning to a different worker or escalating. This provides resilience without cascading failures."
        },
        {
          "id": "D1Q6",
          "domain": 1,
          "scenario": "You are building a research agent that needs to gather information from multiple sources, synthesize findings, and produce a report.",
          "question": "Which agentic pattern best fits this workflow?",
          "options": [
            "Sequential pipeline: Each step depends on the previous",
            "Fan-out/fan-in: Parallel exploration then synthesis",
            "Single agent with memory only",
            "Purely reactive: No planning involved"
          ],
          "correct": 1,
          "explanation": "Fan-out/fan-in is ideal for research tasks: fan-out involves parallel exploration of multiple sources (using multiple tool calls simultaneously), then fan-in synthesizes all findings into a coherent output. This maximizes parallelism while ensuring comprehensive synthesis."
        },
        {
          "id": "D1Q7",
          "domain": 1,
          "scenario": "Your Claude Code setup needs to orchestrate three external APIs: a ticketing system, a knowledge base, and a notification service.",
          "question": "What is the best architectural approach for integrating these services?",
          "options": [
            "Direct API calls from Claude tools",
            "Create wrapper tools that abstract API complexity and handle auth/retries",
            "Use webhooks for all integrations",
            "Build a separate microservice for each API"
          ],
          "correct": 1,
          "explanation": "Creating wrapper tools (MCP servers or custom tools) that abstract API complexity is the recommended approach. These wrappers handle authentication, retries, error handling, and provide a clean interface for Claude. This separates concerns and makes the agentic system more maintainable."
        },
        {
          "id": "D1Q8",
          "domain": 1,
          "scenario": "You want Claude Code to autonomously handle a code review task but stop and ask for clarification on security-related findings.",
          "question": "How do you implement this conditional autonomy?",
          "options": [
            "Set security tool to require always require approval",
            "Create a classification tool that flags security issues, configure approval based on flags",
            "Disable autonomous mode entirely",
            "Use separate Claude instances for security vs. regular code review"
          ],
          "correct": 1,
          "explanation": "The pattern is to create a classification/review tool that returns structured findings including severity flags. Claude then uses this output to determine behavior - continuing autonomously for low-severity issues but stopping for high-severity (security) findings that require human attention. This conditional routing is key to balanced autonomy."
        },
        {
          "id": "D1Q9",
          "domain": 1,
          "scenario": "Your agent system must handle a burst of 100 similar tasks. Each task involves fetching data, processing it, and saving results.",
          "question": "What is the most efficient way to process these tasks?",
          "options": [
            "Process sequentially one at a time",
            "Use batch API with parallel processing where possible",
            "Create 100 separate Claude sessions",
            "Queue tasks and process one per minute"
          ],
          "correct": 1,
          "explanation": "Claude Code supports the Batch API which offers 50% cost savings with 24-hour processing time for bulk operations. For large numbers of similar tasks, batching is far more efficient than sequential processing. For real-time needs within a session, Claude can make multiple parallel tool calls."
        },
        {
          "id": "D1Q10",
          "domain": 1,
          "scenario": "You need to ensure your agent system maintains consistency when processing related tasks across multiple sessions.",
          "question": "What is the recommended approach for session state management?",
          "options": [
            "Store all state in CLAUDE.md for each session",
            "Use external state management with tools that read/write to persistent storage",
            "Rely on Claude's built-in memory",
            "Pass all state via tool parameters each time"
          ],
          "correct": 1,
          "explanation": "For multi-session consistency, use external state management via tools that interact with persistent storage (databases, files, etc.). CLAUDE.md is for project context and instructions, not persistent state storage. Tools can read/write to databases or files, enabling state recovery across sessions."
        },
        {
          "id": "D1Q11",
          "domain": 1,
          "scenario": "Your agent system needs to choose between multiple valid approaches to solve a problem.",
          "question": "How should Claude Code decide which approach to take when multiple options exist?",
          "options": [
            "Always choose the first option in the list",
            "Use a decision-making tool or reasoning to evaluate trade-offs and justify choice",
            "Randomly select an option",
            "Ask the user to decide every time"
          ],
          "correct": 1,
          "explanation": "When multiple valid approaches exist, Claude should use reasoning (Chain of Thought) to evaluate trade-offs and select the most appropriate option based on the context. Creating decision-support tools that provide structured analysis helps Claude make informed choices while maintaining transparency about its reasoning."
        },
        {
          "id": "D1Q12",
          "domain": 1,
          "scenario": "You are designing an agent that processes incoming requests from a webhook and generates appropriate responses.",
          "question": "What considerations are important for webhook-triggered agentic behavior?",
          "options": [
            "Webhooks don't work with Claude Code",
            "Ensure stateless processing with all context in the webhook payload",
            "Always respond synchronously within webhook timeout",
            "Disable tool use for webhook handlers"
          ],
          "correct": 1,
          "explanation": "For webhook-triggered agents, stateless processing is crucial - all necessary context must be in the webhook payload since there's no persistent session. Design for idempotency and consider whether responses must be synchronous (within webhook timeout) or can be handled asynchronously."
        },
        {
          "id": "D1Q13",
          "domain": 1,
          "scenario": "Your Claude Code implementation uses the Anthropic SDK directly rather than the CLI.",
          "question": "What controls do you have over agentic behavior in the SDK vs CLI?",
          "options": [
            "No difference - both work identically",
            "SDK provides more granular control over temperature, max_tokens, and custom headers",
            "CLI provides more agentic features",
            "Only CLI supports tool use"
          ],
          "correct": 1,
          "explanation": "The SDK provides more granular control over API parameters like temperature, max_tokens, and custom headers. Both SDK and CLI support agentic tool use - the difference is in configuration granularity. The CLI simplifies common patterns while the SDK offers more programmatic control."
        },
        {
          "id": "D1Q14",
          "domain": 1,
          "scenario": "You want to implement a pattern where Claude Code can call itself recursively to handle sub-problems.",
          "question": "Is recursion supported, and what is the recommended approach?",
          "options": [
            "Recursion is not supported in Claude Code",
            "Create sub-agent tools that invoke Claude, but avoid infinite recursion with depth limits",
            "Use a loop with stop_reason to implement recursion",
            "Recursion requires external API calls"
          ],
          "correct": 1,
          "explanation": "Recursive patterns are possible by creating sub-agent tools that can invoke Claude. However, implement depth limits to prevent infinite recursion. Use a counter or depth tracker in context, and stop/degrade to simpler approaches when depth limits are reached."
        },
        {
          "id": "D1Q15",
          "domain": 1,
          "scenario": "Your system requires high availability with multiple Claude Code instances handling requests.",
          "question": "What architectural considerations apply to scaling agentic systems?",
          "options": [
            "Claude Code cannot be scaled horizontally",
            "Stateless design with external state storage, load balancing, and circuit breakers",
            "Use a single Claude session for all requests",
            "Scale only vertically with more powerful instances"
          ],
          "correct": 1,
          "explanation": "For HA/scaling, design stateless agents that use external state storage. Implement load balancing across instances, circuit breakers to handle failures, and consider rate limiting. Each request should be self-contained with state stored externally for consistency."
        }
      ]
    },
    {
      "id": 2,
      "name": "Tool Design & MCP Integration",
      "weight": 18,
      "questions": [
        {
          "id": "D2Q1",
          "domain": 2,
          "scenario": "You are designing a tool for Claude Code to search a custom codebase. The codebase has 10,000+ files.",
          "question": "What are the key considerations for designing an efficient search tool?",
          "options": [
            "Return all matching files at once to minimize tool calls",
            "Design the tool to return paginated results with file counts, support query refinement",
            "Only search file names, not contents",
            "Limit to 10 results maximum"
          ],
          "correct": 1,
          "explanation": "For large codebases, design tools with pagination and metadata. Return result counts, support query refinement, and provide ways to explore incrementally. This prevents overwhelming responses while giving Claude the information needed to iterate on searches."
        },
        {
          "id": "D2Q2",
          "domain": 2,
          "scenario": "You need to create an MCP server for a database that Claude Code can query.",
          "question": "What is required to properly configure an MCP server for Claude Code?",
          "options": [
            "MCP servers are not supported in Claude Code",
            "Add server configuration to claude_settings.json with command, args, and env",
            "MCP servers only work with stdio transport",
            "Servers must be written in Python only"
          ],
          "correct": 1,
          "explanation": "MCP servers are configured in claude_settings.json with command, arguments, and environment variables. Claude Code can connect to MCP servers via stdio or HTTP/SSE transports. The configuration specifies how to start the server and what capabilities it provides."
        },
        {
          "id": "D2Q3",
          "domain": 2,
          "scenario": "Your tool returns a large JSON response that Claude needs to process.",
          "question": "What is the best practice for tool output when dealing with large data?",
          "options": [
            "Return as compact JSON on single line",
            "Structure output with clear sections, summaries, and 'truncated' flags for large data",
            "Split into multiple tool calls automatically",
            "Truncate to first 100 characters always"
          ],
          "correct": 1,
          "explanation": "Best practice is structured output with summaries, clear sections, and truncation indicators when data is large. This helps Claude understand the full picture while managing token limits. Include metadata like total count, whether results are truncated, and how to fetch more."
        },
        {
          "id": "D2Q4",
          "domain": 2,
          "scenario": "You are designing a tool that performs destructive operations (deleting files, dropping database tables).",
          "question": "How should you design safety mechanisms into this tool?",
          "options": [
            "Allow all operations - Claude is intelligent enough",
            "Implement dry-run mode, require confirmation flags, add safety checks",
            "Refuse all destructive operations",
            "Only allow via tool_choice='forced'"
          ],
          "correct": 1,
          "explanation": "For destructive operations, implement multiple safety layers: dry-run modes that show what would happen, confirmation flags that must be explicitly set, and pre-operation safety checks. This allows legitimate use while preventing accidental destruction."
        },
        {
          "id": "D2Q5",
          "domain": 2,
          "scenario": "Your tool needs to authenticate with an external service.",
          "question": "What is the recommended approach for handling authentication in Claude Code tools?",
          "options": [
            "Hardcode credentials in tool code",
            "Use environment variables or secure credential storage, pass via config",
            "Ask user for credentials on every call",
            "Use API keys in tool descriptions"
          ],
          "correct": 1,
          "explanation": "Credentials should be handled via environment variables or secure credential storage (like keychain), passed through configuration. Never hardcode credentials or put them in tool descriptions. MCP servers handle this via their own configuration."
        },
        {
          "id": "D2Q6",
          "domain": 2,
          "scenario": "You want Claude Code to choose between multiple tools for a task.",
          "question": "What tool_choice options are available and when should each be used?",
          "options": [
            "tool_choice is not supported",
            "auto (default, Claude chooses), any (any tool allowed), forced (specific tool required)",
            "only one tool_choice value exists",
            "tool_choice requires API call"
          ],
          "correct": 1,
          "explanation": "tool_choice has three options: 'auto' lets Claude choose based on its reasoning, 'any' allows any available tool, and 'forced' requires a specific tool to be called. Use forced for deterministic workflows, auto for flexible problem-solving, and any when you want Claude to decide from the full set."
        },
        {
          "id": "D2Q7",
          "domain": 2,
          "scenario": "You are creating a custom tool that wraps a CLI command.",
          "question": "What considerations apply to CLI wrapper tools?",
          "options": [
            "CLI wrappers don't work with Claude Code",
            "Handle timeouts, parse stdout/stderr, expose flags as tool parameters",
            "Always use shell=True for commands",
            "Return raw CLI output without parsing"
          ],
          "correct": 1,
          "explanation": "CLI wrapper tools should handle timeouts (CLI commands can hang), parse stdout/stderr for structured output, and expose relevant flags as tool parameters. This makes CLI tools reliable and their outputs usable by Claude for decision-making."
        },
        {
          "id": "D2Q8",
          "domain": 2,
          "scenario": "Your MCP server needs to provide multiple related capabilities.",
          "question": "How should you structure an MCP server with multiple tools?",
          "options": [
            "One MCP server per tool",
            "Group related tools into logical namespaces, use consistent naming",
            "MCP servers only support single tools",
            "Use different MCP protocol for each tool"
          ],
          "correct": 1,
          "explanation": "Group related capabilities into logical namespaces within a single MCP server. Use consistent naming conventions (e.g., 'database_query', 'database_insert'). This makes the server manageable and Claude's tool discovery intuitive."
        },
        {
          "id": "D2Q9",
          "domain": 2,
          "scenario": "You are designing a tool that fetches data from an external API.",
          "question": "What error handling should the tool implement?",
          "options": [
            "Return raw HTTP errors",
            "Implement retries, map errors to meaningful messages, include request IDs for debugging",
            "Fail silently on errors",
            "Only handle network errors, not API errors"
          ],
          "correct": 1,
          "explanation": "Robust tools implement retry logic with exponential backoff, map error codes to meaningful messages, and include request IDs for debugging. This helps Claude understand failures and attempt recovery, while providing traceability."
        },
        {
          "id": "D2Q10",
          "domain": 2,
          "scenario": "Your tool accepts user input that needs validation before processing.",
          "question": "How should input validation be handled?",
          "options": [
            "Pass through to backend for validation",
            "Validate in tool, return clear error messages, sanitize inputs",
            "No validation needed - Claude provides valid input",
            "Only validate on first call"
          ],
          "correct": 1,
          "explanation": "Tools should validate inputs and return clear error messages when validation fails. Sanitize inputs to prevent injection attacks. This provides fast feedback and prevents wasted API calls with invalid data."
        },
        {
          "id": "D2Q11",
          "domain": 2,
          "scenario": "You need to create a tool that provides code analysis capabilities.",
          "question": "What output format best supports Claude's code understanding?",
          "options": [
            "Free-form text descriptions",
            "Structured output with severity, location (file:line), and suggested fixes",
            "Only return pass/fail",
            "Output JSON only"
          ],
          "correct": 1,
          "explanation": "Structured output with severity levels, precise locations (file:line:column), and actionable suggestions enables Claude to understand issues and take appropriate action. Free-form text is hard to parse and act upon programmatically."
        },
        {
          "id": "D2Q12",
          "domain": 2,
          "scenario": "Your tool performs operations that may take significant time.",
          "question": "How should long-running operations be handled?",
          "options": [
            "Wait synchronously until complete",
            "Implement async patterns: job IDs, polling, callbacks, or streaming results",
            "Refuse long operations",
            "Use separate tool for status"
          ],
          "correct": 1,
          "explanation": "For long operations, implement async patterns: return job IDs immediately, provide status checking tools, support callbacks or streaming. This prevents timeouts and gives Claude visibility into progress."
        },
        {
          "id": "D2Q13",
          "domain": 2,
          "scenario": "You want to ensure tools are discoverable and understandable by Claude.",
          "question": "What makes a tool description effective for Claude?",
          "options": [
            "Brief one-line descriptions are best",
            "Clear purpose, parameter descriptions, expected output format, usage examples",
            "Describe only what the tool does, not how to use it",
            "Use technical jargon for precision"
          ],
          "correct": 1,
          "explanation": "Effective tool descriptions include: what the tool does (clear purpose), all parameters with types and constraints, expected output format, and usage examples. This helps Claude understand when and how to use the tool appropriately."
        },
        {
          "id": "D2Q14",
          "domain": 2,
          "scenario": "You are building an MCP server for file system operations.",
          "question": "What security considerations apply?",
          "options": [
            "No security needed for local tools",
            "Implement path validation, prevent directory traversal, scope to allowed paths",
            "Allow all file operations",
            "Security is handled by Claude Code"
          ],
          "correct": 1,
          "explanation": "Even for local operations, implement security: validate paths to prevent traversal attacks (.. attacks), scope operations to allowed directories, and consider read-only vs. write operations. Don't rely solely on Claude's judgment."
        },
        {
          "id": "D2Q15",
          "domain": 2,
          "scenario": "Your tool provides search functionality across multiple data sources.",
          "question": "How should you handle source diversity in the tool?",
          "options": [
            "Create separate tools for each source",
            "Unified search tool that aggregates results with source attribution",
            "Only search one source at a time",
            "Let Claude iterate through sources manually"
          ],
          "correct": 1,
          "explanation": "Design unified search tools that can query multiple sources and aggregate results with clear source attribution. This is more efficient than Claude making multiple sequential calls, while maintaining transparency about where results came from."
        }
      ]
    },
    {
      "id": 3,
      "name": "Claude Code Configuration & Workflows",
      "weight": 20,
      "questions": [
        {
          "id": "D3Q1",
          "domain": 3,
          "scenario": "You have project-specific instructions in CLAUDE.md and want to add team-wide guidelines.",
          "question": "How does the CLAUDE.md hierarchy work?",
          "options": [
            "Only one CLAUDE.md is recognized",
            "CLAUDE.md in project root, ~/.claude/CLAUDE.md for user prefs, both merge with project taking priority",
            "User settings always override project settings",
            "Environment variables override all"
          ],
          "correct": 1,
          "explanation": "CLAUDE.md hierarchy: project root CLAUDE.md provides project-specific instructions, ~/.claude/CLAUDE.md provides user preferences. Both are read, with project instructions typically taking priority for project-specific behavior. This allows team standards at project level while preserving personal preferences."
        },
        {
          "id": "D3Q2",
          "domain": 3,
          "scenario": "You want Claude Code to always use a specific coding style in your project.",
          "question": "Where and how should you specify this?",
          "options": [
            "In environment variables",
            "In CLAUDE.md with specific rules and examples",
            "In .claude.json settings only",
            "In a separate style.md file"
          ],
          "correct": 1,
          "explanation": "Code style preferences should be in CLAUDE.md with specific rules, examples of preferred patterns, and explanations of why certain approaches are preferred. Claude reads and follows these instructions when generating code."
        },
        {
          "id": "D3Q3",
          "domain": 3,
          "scenario": "You need to restrict Claude Code from making network requests in your project.",
          "question": "How do you configure allowed/denied tools?",
          "options": [
            "Network restrictions not possible",
            "Use 'allow' and 'deny' lists in CLAUDE.md or claude_settings.json",
            "Set network_mode=offline",
            "Use iptables rules"
          ],
          "correct": 1,
          "explanation": "Configure allowed/denied tools via 'allow' and 'deny' lists in CLAUDE.md or claude_settings.json. For example, 'allow: [Read, Write, Edit]' or 'deny: [Bash(cmd=curl)]'. This controls what tools Claude can use."
        },
        {
          "id": "D3Q4",
          "domain": 3,
          "scenario": "Your team wants to enforce code review before any PR is created.",
          "question": "How do you configure this workflow rule?",
          "options": [
            "This cannot be configured in Claude Code",
            "Add workflow rules in CLAUDE.md specifying review requirements",
            "Use git hooks only",
            "Configure in .gitconfig"
          ],
          "correct": 1,
          "explanation": "Workflow rules belong in CLAUDE.md - specify required checks, review requirements, testing mandates before commits/PRs. Claude reads and follows these workflow instructions to ensure team standards are met."
        },
        {
          "id": "D3Q5",
          "domain": 3,
          "scenario": "You want to customize Claude Code's behavior for a specific directory within your project.",
          "question": "How can you have different rules for different directories?",
          "options": [
            "Directory-specific config not supported",
            "Use CLAUDE.md files in subdirectories with local rules that inherit/override",
            "Create separate .claude.json per directory",
            "Use environment variables to switch configs"
          ],
          "correct": 1,
          "explanation": "Subdirectory CLAUDE.md files can provide directory-specific rules that apply when Claude works in that directory. These inherit from the root CLAUDE.md and can add or override rules specific to that area of the codebase."
        },
        {
          "id": "D3Q6",
          "domain": 3,
          "scenario": "You want Claude to prefer using TypeScript over JavaScript in your project.",
          "question": "How do you express this preference?",
          "options": [
            "TypeScript preference cannot be configured",
            "Specify in CLAUDE.md with clear rationale and examples",
            "Only via file extensions",
            "This requires code generation rules"
          ],
          "correct": 1,
          "explanation": "Language and framework preferences go in CLAUDE.md. Specify the preference clearly with rationale (e.g., 'Use TypeScript for better type safety and IDE support') and examples of preferred patterns."
        },
        {
          "id": "D3Q7",
          "domain": 3,
          "scenario": "Your project has specific testing requirements that differ from defaults.",
          "question": "Where should test configuration be specified?",
          "options": [
            "In package.json only",
            "In CLAUDE.md with test framework, coverage requirements, and testing patterns to use",
            "In a separate test.md",
            "Testing cannot be customized"
          ],
          "correct": 1,
          "explanation": "Testing requirements belong in CLAUDE.md: specify the test framework, coverage requirements, patterns to follow (unit vs integration vs e2e), and any project-specific test setup requirements."
        },
        {
          "id": "D3Q8",
          "domain": 3,
          "scenario": "You need to configure Claude Code to use specific MCP servers for a project.",
          "question": "How do you configure MCP servers per project?",
          "options": [
            "MCP servers are global only",
            "Configure in claude_settings.json per project or globally",
            "Must be in CLAUDE.md",
            "MCP servers cannot be configured"
          ],
          "correct": 1,
          "explanation": "MCP servers are configured in claude_settings.json (project or global). Project-level config allows different servers per project. Configure command, args, env, and transport type in the settings file."
        },
        {
          "id": "D3Q9",
          "domain": 3,
          "scenario": "You want Claude Code to always run tests before committing code.",
          "question": "How do you enforce this pre-commit requirement?",
          "options": [
            "This cannot be enforced",
            "Add pre-commit rules in CLAUDE.md specifying test requirements before git operations",
            "Use git hooks independently",
            "Configure in .gitignore"
          ],
          "correct": 1,
          "explanation": "Pre-commit requirements are specified in CLAUDE.md: 'Before creating a commit, always run tests and ensure they pass', 'Run linting before commit', etc. Claude will follow these instructions before git operations."
        },
        {
          "id": "D3Q10",
          "domain": 3,
          "scenario": "Your project uses a monorepo with multiple packages.",
          "question": "How should you structure CLAUDE.md for a monorepo?",
          "options": [
            "Single root CLAUDE.md for entire monorepo",
            "Root CLAUDE.md for overall structure, package-level CLAUDE.md for specific rules",
            "No CLAUDE.md needed",
            "One CLAUDE.md per package"
          ],
          "correct": 1,
          "explanation": "Monorepo structure: root CLAUDE.md for overall project context, build commands, workspace structure. Package-level CLAUDE.md for specific rules per component (e.g., 'frontend package uses React', 'backend uses Django'). Claude reads the relevant files based on current working directory."
        },
        {
          "id": "D3Q11",
          "domain": 3,
          "scenario": "You want to configure which shell commands Claude is allowed to execute.",
          "question": "How do you restrict Bash tool commands?",
          "options": [
            "Bash cannot be restricted",
            "Use allow/deny patterns in claude_settings.json, e.g., deny: ['Bash(cmd=rm -rf)']",
            "Disable Bash entirely",
            "Only allow npm commands"
          ],
          "correct": 1,
          "explanation": "Bash tool can be restricted using allow/deny patterns in claude_settings.json. Example: 'deny: [Bash(cmd=rm -rf), Bash(cmd=sudo)]' prevents dangerous commands. You can also allow specific command patterns."
        },
        {
          "id": "D3Q12",
          "domain": 3,
          "scenario": "You want to set up project initialization workflow that Claude follows for new projects.",
          "question": "How do you define this workflow?",
          "options": [
            "Workflows cannot be defined",
            "Document initialization steps in CLAUDE.md with ordered steps and required validations",
            "Use a separate workflow.md",
            "Only via prompts"
          ],
          "correct": 1,
          "explanation": "Define workflows in CLAUDE.md with ordered steps: 'When initializing a new feature: 1) Create feature branch, 2) Write tests first, 3) Implement feature, 4) Verify tests pass, 5) Update documentation'. Claude follows these documented workflows."
        },
        {
          "id": "D3Q13",
          "domain": 3,
          "scenario": "Your organization has security policies that must be followed.",
          "question": "How do you encode security requirements for Claude?",
          "options": [
            "Security cannot be enforced",
            "Add security requirements in CLAUDE.md: allowed libraries, secret handling, audit requirements",
            "Use environment variables",
            "Security is Claude's responsibility"
          ],
          "correct": 1,
          "explanation": "Security policies go in CLAUDE.md: 'Never commit secrets to git', 'Use environment variables for API keys', 'Follow OWASP guidelines', 'All user input must be sanitized', 'Require security review for auth code'. Claude follows these when generating code."
        },
        {
          "id": "D3Q14",
          "domain": 3,
          "scenario": "You want Claude to use specific tools in specific ways, like always using 'Search' before 'Read' files.",
          "question": "How do you specify tool usage patterns?",
          "options": [
            "Tool ordering cannot be specified",
            "Document tool usage patterns and best practices in CLAUDE.md",
            "Configure in tool definitions",
            "Use system prompts only"
          ],
          "correct": 1,
          "explanation": "Tool usage preferences are documented in CLAUDE.md: 'Always use Search before Read to find relevant files', 'Use Edit instead of Write when modifying existing files', 'Run tests with verbose output'. Claude follows these tool-usage guidelines."
        },
        {
          "id": "D3Q15",
          "domain": 3,
          "scenario": "You want to track which CLAUDE.md rules are being followed in your project.",
          "question": "How do you verify CLAUDE.md compliance?",
          "options": [
            "No verification available",
            "Manual review, consider adding checklist or compliance tests in your codebase",
            "Automatic enforcement",
            "Claude reports compliance automatically"
          ],
          "correct": 1,
          "explanation": "CLAUDE.md compliance is manual - review code against rules. Consider adding compliance checks: linting rules that enforce style, test suites that verify patterns, or code review checklists. There's no automatic CLAUDE.md compliance reporting."
        }
      ]
    },
    {
      "id": 4,
      "name": "Prompt Engineering & Structured Output",
      "weight": 20,
      "questions": [
        {
          "id": "D4Q1",
          "domain": 4,
          "scenario": "You need Claude to return data in a specific JSON format for your API integration.",
          "question": "What is the best approach for structured output?",
          "options": [
            "Ask for JSON in the prompt",
            "Use structured output syntax (### Output, ###, XML tags) with examples in the prompt",
            "JSON is not supported",
            "Parse output after generation"
          ],
          "correct": 1,
          "explanation": "Use structured output syntax: delimit output sections with markers like '### Output' / '###', use XML tags, include examples of the exact format needed. Claude is trained to follow these structural instructions and produce predictable output formats."
        },
        {
          "id": "D4Q2",
          "domain": 4,
          "scenario": "You want Claude to analyze code and identify potential bugs.",
          "question": "What prompt structure works best for analytical tasks?",
          "options": [
            "Simple one-line prompts",
            "Chain of thought: instruct to 'think step by step', provide framework for analysis",
            "Only code input, no prompt needed",
            "Use system messages only"
          ],
          "correct": 1,
          "explanation": "For analytical tasks, use Chain of Thought prompting: explicitly instruct Claude to 'think step by step' or 'analyze the problem systematically'. Provide a framework: '1) Understand the code, 2) Identify patterns, 3) Spot anomalies, 4) Categorize findings'. This structures the reasoning."
        },
        {
          "id": "D4Q3",
          "domain": 4,
          "scenario": "You need Claude to generate multiple вариантов (variants) of a response.",
          "question": "How do you prompt for multiple options?",
          "options": [
            "Claude cannot generate multiple options",
            "Explicitly request N variants with criteria for differentiation",
            "Ask once, then ask again",
            "Use temperature parameter only"
          ],
          "correct": 1,
          "explanation": "To get multiple options, explicitly request them: 'Provide 3 different approaches to solve this: option 1 focusing on simplicity, option 2 focusing on performance, option 3 focusing on maintainability'. Specify differentiation criteria."
        },
        {
          "id": "D4Q4",
          "domain": 4,
          "scenario": "Your prompt produces inconsistent output formats across different runs.",
          "question": "How do you improve output consistency?",
          "options": [
            "Lower temperature to 0",
            "Use explicit format instructions with examples, consider output validation",
            "Cannot improve consistency",
            "Use higher temperature"
          ],
          "correct": 1,
          "explanation": "Improve consistency with: explicit format instructions with examples, lower temperature (0-0.3), structured output syntax, and output validation (have Claude verify its output matches the required format). Examples are crucial for consistency."
        },
        {
          "id": "D4Q5",
          "domain": 4,
          "scenario": "You want Claude to refuse certain requests (e.g., generating harmful content).",
          "question": "How do you specify refusal behavior?",
          "options": [
            "Refusal cannot be configured",
            "Define refusal criteria and suggested alternatives in system/prompt",
            "Use allow/deny lists",
            "Claude refuses automatically"
          ],
          "correct": 1,
          "explanation": "Define refusal conditions in your prompts: 'If asked to X, refuse and explain why, then suggest alternative Y'. Claude will follow these refusal guidelines while providing helpful alternatives when appropriate."
        },
        {
          "id": "D4Q6",
          "domain": 4,
          "scenario": "You need Claude to extract specific fields from unstructured text.",
          "question": "What prompt structure works for information extraction?",
          "options": [
            "No special structure needed",
            "Define extraction schema with field names, types, and examples",
            "Use extraction tools only",
            "Prompt doesn't affect extraction"
          ],
          "correct": 1,
          "explanation": "For extraction tasks, define a clear schema: field name, expected type, format, example. Use XML tags or JSON Schema notation. Example: 'Extract: name (string, person name), date (ISO 8601 format), amount (decimal, in USD)'. Provide example input/output pairs."
        },
        {
          "id": "D4Q7",
          "domain": 4,
          "scenario": "You want Claude to iterate on code improvements until it meets specific criteria.",
          "question": "How do you structure iterative prompting?",
          "options": [
            "One-shot prompts only",
            "Define iteration criteria, stopping conditions, and feedback mechanism",
            "Ask Claude to iterate forever",
            "Cannot iterate via prompts"
          ],
          "correct": 1,
          "explanation": "Structure iteration with: clear acceptance criteria ('stop when tests pass and coverage > 80%'), feedback mechanism ('after each iteration, run X and report results'), and explicit stopping conditions. This enables Claude to iterate autonomously toward goals."
        },
        {
          "id": "D4Q8",
          "domain": 4,
          "scenario": "Your prompt needs to handle edge cases gracefully.",
          "question": "How do you specify edge case handling?",
          "options": [
            "Edge cases cannot be handled",
            "Define explicit edge case conditions and appropriate responses for each",
            "Assume happy path only",
            "Use try-catch in prompts"
          ],
          "correct": 1,
          "explanation": "Document edge cases explicitly: 'If input is empty, return {status: empty, message: ...}', 'If input exceeds 1000 chars, truncate and warn', 'If format invalid, report specific issues'. This makes behavior predictable across edge cases."
        },
        {
          "id": "D4Q9",
          "domain": 4,
          "scenario": "You want Claude to explain its reasoning, not just provide answers.",
          "question": "How do you prompt for explanations?",
          "options": [
            "Cannot request explanations",
            "Include 'explain your reasoning' or 'show your work' in prompts",
            "Use system messages",
            "Claude explains automatically"
          ],
          "correct": 1,
          "explanation": "Explicitly request reasoning: 'Explain your reasoning step by step', 'Show your thought process', 'Justify why you chose this approach'. Claude will include explanation sections in its output when prompted."
        },
        {
          "id": "D4Q10",
          "domain": 4,
          "scenario": "You need to balance detail vs. brevity in Claude's responses.",
          "question": "How do you control response length?",
          "options": [
            "Length cannot be controlled",
            "Specify length constraints: 'in 2-3 sentences', 'under 100 words', 'detailed paragraph'",
            "Use max_tokens only",
            "Brief is always better"
          ],
          "correct": 1,
          "explanation": "Control length explicitly: 'Explain in 2-3 sentences', 'Provide a detailed explanation (2-3 paragraphs)', 'Summarize in one sentence', 'Under 100 words'. Combine with max_tokens for hard limits. Be specific about desired verbosity."
        },
        {
          "id": "D4Q11",
          "domain": 4,
          "scenario": "You want Claude to follow a specific persona or tone.",
          "question": "How do you specify persona in prompts?",
          "options": [
            "Persona cannot be specified",
            "Define persona traits, communication style, example phrases in prompt",
            "Use temperature only",
            "Persona requires system prompt"
          ],
          "correct": 1,
          "explanation": "Define persona explicitly: 'You are a senior engineer who is precise, prefers defensive programming, and explains concepts with analogies', 'Tone: friendly but professional', 'Communication style: concise, uses technical terms appropriately'. Include example phrases."
        },
        {
          "id": "D4Q12",
          "domain": 4,
          "scenario": "Your structured output needs to handle optional fields.",
          "question": "How do you specify optional fields?",
          "options": [
            "All fields are required",
            "Mark optional fields clearly, define when they should/shouldn't be present",
            "Always return null for optional",
            "Optional not supported"
          ],
          "correct": 1,
          "explanation": "For optional fields, clearly mark them and specify conditions: 'notes (optional, include only if relevant context provided)', 'metadata (optional, include only for security-related findings)'. Define when each optional field makes sense."
        },
        {
          "id": "D4Q13",
          "domain": 4,
          "scenario": "You need to chain multiple prompts where output of one feeds into the next.",
          "question": "What is the best approach for prompt chaining?",
          "options": [
            "Prompts cannot be chained",
            "Design output format of each prompt to serve as input to next, use consistent structure",
            "Use separate Claude sessions",
            "Chain in system prompt only"
          ],
          "correct": 1,
          "explanation": "For prompt chaining, design each step's output to serve as the next step's input. Use consistent structured formats. Example: step 1 extracts data to JSON, step 2 transforms that JSON, step 3 formats for output. Each transition is explicit."
        },
        {
          "id": "D4Q14",
          "domain": 4,
          "scenario": "You want Claude to prioritize certain aspects of a response over others.",
          "question": "How do you specify priorities?",
          "options": [
            "Priorities cannot be specified",
            "Explicitly rank criteria: 'Most important: correctness, then performance, then readability'",
            "Use only first criterion",
            "Claude decides priorities"
          ],
          "correct": 1,
          "explanation": "State priorities explicitly: 'Priority order: 1) correctness, 2) security, 3) performance, 4) readability', 'If trade-offs needed, favor X over Y'. This guides Claude's decision-making when balancing competing considerations."
        },
        {
          "id": "D4Q15",
          "domain": 4,
          "scenario": "You want to validate that Claude's output meets your requirements.",
          "question": "How do you build validation into prompts?",
          "options": [
            "Validation cannot be in prompts",
            "Add self-check step: 'Before responding, verify output meets: [criteria]'",
            "Validate after generation only",
            "Use tools for validation"
          ],
          "correct": 1,
          "explanation": "Build validation into prompts with self-check: 'Before responding, verify: 1) output is valid JSON, 2) all required fields present, 3) values in expected ranges', 'If validation fails, regenerate with corrections'. This catches issues before output is used."
        }
      ]
    },
    {
      "id": 5,
      "name": "Context Management & Reliability",
      "weight": 15,
      "questions": [
        {
          "id": "D5Q1",
          "domain": 5,
          "scenario": "Your Claude Code session needs to work with a large codebase but is hitting context limits.",
          "question": "What strategies help manage context effectively?",
          "options": [
            "Context limits cannot be managed",
            "Use file selection strategically, focus on relevant sections, use tools that summarize",
            "Disable context limits",
            "Split into multiple sessions"
          ],
          "correct": 1,
          "explanation": "Context management strategies: use file selection tools to focus on relevant code, employ tools that provide summaries rather than full file contents, use grep/search to locate context before reading, break large files into relevant sections, leverage CLAUDE.md for persistent context."
        },
        {
          "id": "D5Q2",
          "domain": 5,
          "scenario": "You need to track conversation history across multiple Claude Code sessions.",
          "question": "How do you maintain session continuity?",
          "options": [
            "Sessions cannot share history",
            "Use external tools to store/retrieve conversation state, summarize key points to CLAUDE.md",
            "Copy conversation history manually",
            "Use clipboard"
          ],
          "correct": 1,
          "explanation": "For multi-session continuity, store important context externally (files, databases), update CLAUDE.md with project state and key decisions, use tools to persist and retrieve conversation summaries. Claude can read its own previous context from persistent storage."
        },
        {
          "id": "D5Q3",
          "domain": 5,
          "scenario": "Your agent is making repeated API calls that are timing out.",
          "question": "What reliability patterns should you implement?",
          "options": [
            "Timeouts cannot be handled",
            "Implement retry with exponential backoff, circuit breakers, timeout handling in tools",
            "Reduce timeout values",
            "Ignore timeouts"
          ],
          "correct": 1,
          "explanation": "Implement reliability patterns: retry logic with exponential backoff (try, wait, retry with longer delay), circuit breakers (stop calling after repeated failures), timeout handling (set appropriate timeouts, handle timeout errors gracefully). This prevents cascading failures."
        },
        {
          "id": "D5Q4",
          "domain": 5,
          "scenario": "You want Claude to always have access to project documentation.",
          "question": "How do you ensure documentation is accessible?",
          "options": [
            "Documentation cannot be auto-accessed",
            "Reference docs in CLAUDE.md, use tools that index/search documentation",
            "Copy docs to prompt",
            "Manual lookup only"
          ],
          "correct": 1,
          "explanation": "Ensure documentation access: reference key docs in CLAUDE.md, create tools that search/index documentation, keep docs in standard locations (docs/, README.md), use tools that can query docs (grep, Search). This gives Claude context without cluttering prompts."
        },
        {
          "id": "D5Q5",
          "domain": 5,
          "scenario": "Your agent is producing inconsistent results on similar inputs.",
          "question": "How do you improve reliability and consistency?",
          "options": [
            "Consistency cannot be improved",
            "Use deterministic prompts, set low temperature, implement output validation",
            "Increase randomness",
            "Use different models"
          ],
          "correct": 1,
          "explanation": "Improve consistency: use deterministic prompts with clear instructions, set temperature to 0-0.3 for consistency over creativity, implement output validation (have Claude verify its output), document edge cases explicitly. Consistency requires controlled randomness."
        },
        {
          "id": "D5Q6",
          "domain": 5,
          "scenario": "You need to handle partial failures in multi-step operations.",
          "question": "What pattern should you use?",
          "options": [
            "Cannot handle partial failures",
            "Implement checkpointing, track completed steps, support resume from failures",
            "Restart from beginning on failure",
            "Ignore failures"
          ],
          "correct": 1,
          "explanation": "Handle partial failures with checkpointing: track completed steps in external state, implement resume capability, design operations to be idempotent (safe to retry). When failures occur, Claude can resume from the last successful checkpoint rather than restarting."
        },
        {
          "id": "D5Q7",
          "domain": 5,
          "scenario": "Your Claude Code session is losing important context mid-conversation.",
          "question": "How do you prevent context loss?",
          "options": [
            "Context loss cannot be prevented",
            "Periodically summarize and store key context, use CLAUDE.md for persistent info",
            "Make shorter conversations",
            "Use more powerful model"
          ],
          "correct": 1,
          "explanation": "Prevent context loss: periodically summarize important points to external storage, use CLAUDE.md for persistent context, store key decisions and state externally. Claude can read these summaries to restore context when it gets lost or at session start."
        },
        {
          "id": "D5Q8",
          "domain": 5,
          "scenario": "You want to monitor Claude Code's behavior for debugging.",
          "question": "What logging approaches are available?",
          "options": [
            "No logging available",
            "Log tool calls and results, track decision points, use debugging tools",
            "Only console logging",
            "Logging slows down execution"
          ],
          "correct": 1,
          "explanation": "Implement logging: log tool calls with parameters and results, track decision points and reasoning, log errors and retries. This helps debug issues, understand Claude's behavior, and identify patterns in failures. Build logging into custom tools."
        },
        {
          "id": "D5Q9",
          "domain": 5,
          "scenario": "Your tool is failing intermittently with no clear pattern.",
          "question": "How do you debug intermittent failures?",
          "options": [
            "Intermittent failures cannot be debugged",
            "Add detailed logging, track failure conditions, implement health checks",
            "Ignore if rare",
            "Disable the tool"
          ],
          "correct": 1,
          "explanation": "Debug intermittent failures: add detailed logging capturing all relevant state, track failure patterns (time, input patterns, system conditions), implement health checks to detect degraded state. Intermittent failures often reveal patterns with enough observability."
        },
        {
          "id": "D5Q10",
          "domain": 5,
          "scenario": "You need to ensure Claude respects rate limits on external APIs.",
          "question": "How do you implement rate limiting?",
          "options": [
            "Rate limiting not possible in Claude Code",
            "Implement rate limiting in tools/APIs, track usage, queue requests when limits hit",
            "Ignore rate limits",
            "Use separate accounts"
          ],
          "correct": 1,
          "explanation": "Rate limiting is implemented in tools/wrappers: track API usage, implement queue for requests when limits approach, use exponential backoff on 429 errors, distribute requests over time. This prevents hitting limits and getting blocked."
        },
        {
          "id": "D5Q11",
          "domain": 5,
          "scenario": "Your agent system needs to recover from catastrophic failures.",
          "question": "What resilience patterns apply?",
          "options": [
            "Resilience cannot be designed",
            "Implement health checks, graceful degradation, fallback behaviors, state recovery",
            "Accept failures",
            "Restart everything"
          ],
          "correct": 1,
          "explanation": "Design resilience: health checks to detect failures, graceful degradation (fallback to simpler behavior), fallback behaviors (use cached data if API fails), state recovery (restore from checkpoints). Plan for failure rather than assuming everything works."
        },
        {
          "id": "D5Q12",
          "domain": 5,
          "scenario": "You want to track the cost of Claude Code operations.",
          "question": "How do you monitor costs?",
          "options": [
            "Cost monitoring not available",
            "Track token usage via API responses, log operations, analyze patterns",
            "Estimate only",
            "Costs are fixed"
          ],
          "correct": 1,
          "explanation": "Monitor costs via API: track token counts from API responses (input/output tokens), log operations with their costs, analyze patterns to identify expensive operations. Claude API returns token counts - use these for cost tracking and optimization."
        },
        {
          "id": "D5Q13",
          "domain": 5,
          "scenario": "Your Claude Code integration needs to handle authentication tokens that expire.",
          "question": "How do you manage credential lifecycle?",
          "options": [
            "Credentials cannot be managed",
            "Implement token refresh, handle 401 errors, store credentials securely",
            "Use long-lived tokens",
            "Ignore expiration"
          ],
          "correct": 1,
          "explanation": "Manage credentials: implement token refresh mechanisms, handle 401 errors by re-authenticating, store credentials securely (env vars, keychain), track token expiry and refresh proactively. Don't let expired credentials cause failures."
        },
        {
          "id": "D5Q14",
          "domain": 5,
          "scenario": "You need to test that your Claude Code integration handles errors correctly.",
          "question": "What testing approaches work?",
          "options": [
            "Error handling cannot be tested",
            "Simulate error conditions, test failure modes, verify graceful degradation",
            "Only test happy path",
            "Testing is optional"
          ],
          "correct": 1,
          "explanation": "Test error handling: simulate tool failures, network errors, invalid inputs, rate limiting. Verify Claude handles each error type gracefully, retries appropriately, and provides useful feedback. Test the failure paths, not just happy paths."
        },
        {
          "id": "D5Q15",
          "domain": 5,
          "scenario": "Your agent system must handle sudden increases in load.",
          "question": "How do you ensure scalability?",
          "options": [
            "Scalability not applicable",
            "Design stateless agents, implement queuing, use horizontal scaling with load balancing",
            "Vertical scaling only",
            "Limit concurrent requests"
          ],
          "correct": 1,
          "explanation": "Ensure scalability: design stateless agents that can run on any instance, implement request queuing to handle bursts, use horizontal scaling with load balancing. The agent logic itself should be stateless, with state stored externally for consistency."
        }
      ]
    }
  ],
  "scenarios": [
    {
      "id": 1,
      "name": "Customer Support Resolution Agent",
      "description": "Build an autonomous customer support agent that can handle tier-1 inquiries, escalate appropriately, and maintain conversation context.",
      "required": false,
      "questionCount": 4
    },
    {
      "id": 2,
      "name": "Code Generation with Claude Code",
      "description": "Design a system for automated code generation with proper validation, testing, and review workflows.",
      "required": false,
      "questionCount": 4
    },
    {
      "id": 3,
      "name": "Multi-Agent Research System",
      "description": "Create a research agent that coordinates multiple sub-agents to gather, analyze, and synthesize information.",
      "required": false,
      "questionCount": 4
    },
    {
      "id": 4,
      "name": "Developer Productivity with Claude",
      "description": "Implement Claude Code integration for developer workflows including code review, refactoring, and documentation.",
      "required": false,
      "questionCount": 4
    },
    {
      "id": 5,
      "name": "Claude Code for CI/CD",
      "description": "Build CI/CD pipeline integration with Claude Code for automated testing, deployment, and monitoring.",
      "required": false,
      "questionCount": 4
    },
    {
      "id": 6,
      "name": "Structured Data Extraction",
      "description": "Design a system for extracting structured data from unstructured sources using Claude Code.",
      "required": false,
      "questionCount": 4
    }
  ],
  "flashcards": [
    {
      "id": "FC1",
      "front": "What are the two main stop_reason values?",
      "back": "stop_reason='tool_use' (Claude is making tool calls to execute a plan) and stop_reason='end_turn' (Claude has completed a thought and needs user input to continue)"
    },
    {
      "id": "FC2",
      "front": "What is hub-and-spoke orchestration?",
      "back": "A pattern where a central coordinator (hub) delegates tasks to specialized sub-agents (spokes). The hub uses stop_reason='tool_use' to invoke sub-agent capabilities."
    },
    {
      "id": "FC3",
      "front": "What is the CLAUDE.md hierarchy?",
      "back": "Project root CLAUDE.md for project-specific instructions, ~/.claude/CLAUDE.md for user preferences. Both are read, with project settings typically taking priority for project-specific behavior."
    },
    {
      "id": "FC4",
      "front": "What are the three tool_choice options?",
      "back": "auto (default - Claude chooses), any (any tool allowed), forced (specific tool must be called). Use forced for deterministic workflows, auto for flexible problem-solving."
    },
    {
      "id": "FC5",
      "front": "What is the Batch API benefit?",
      "back": "50% cost savings with 24-hour processing time for bulk operations. Ideal for large numbers of similar, non-time-sensitive tasks."
    },
    {
      "id": "FC6",
      "front": "What are the 5 exam domains and their weights?",
      "back": "Domain 1: Agentic Architecture & Orchestration (27%), Domain 2: Tool Design & MCP Integration (18%), Domain 3: Claude Code Configuration & Workflows (20%), Domain 4: Prompt Engineering & Structured Output (20%), Domain 5: Context Management & Reliability (15%)"
    },
    {
      "id": "FC7",
      "front": "What is the exam format?",
      "back": "60 multiple choice questions, scenario-based, 120 minutes, passing score 720/1000, 4 of 6 scenarios tested"
    },
    {
      "id": "FC8",
      "front": "What are best practices for tool output?",
      "back": "Structure output with clear sections, include summaries for large data, use truncation flags, provide metadata (counts, pagination info)"
    },
    {
      "id": "FC9",
      "front": "How do you implement conditional autonomy?",
      "back": "Create classification/decision tools that evaluate conditions and return flags. Claude uses these flags to decide between autonomous handling or escalation (e.g., stop for security issues, continue for routine tasks)"
    },
    {
      "id": "FC10",
      "front": "What is Chain of Thought prompting?",
      "back": "A technique where you instruct Claude to 'think step by step' or provide a framework for systematic analysis. Structures reasoning and improves analytical task outputs."
    },
    {
      "id": "FC11",
      "front": "What is fan-out/fan-in pattern?",
      "back": "Fan-out: parallel exploration of multiple sources. Fan-in: synthesis of findings into coherent output. Ideal for research tasks that gather from multiple sources."
    },
    {
      "id": "FC12",
      "front": "How do you handle credential lifecycle?",
      "back": "Implement token refresh, handle 401 errors by re-authenticating, store credentials securely (env vars, keychain), track expiry and refresh proactively."
    },
    {
      "id": "FC13",
      "front": "What is checkpointing for reliability?",
      "back": "Track completed steps in external state, implement resume capability, design operations to be idempotent. Allows recovery from failures without restarting from beginning."
    },
    {
      "id": "FC14",
      "front": "What are anti-patterns for Claude Code tools?",
      "back": "Hardcoding credentials, not handling timeouts, returning unstructured data, missing error handling, no retry logic, not validating inputs, overwhelming responses with too much data"
    },
    {
      "id": "FC15",
      "front": "How do you configure MCP servers?",
      "back": "Configure in claude_settings.json with command, arguments, and environment variables. Can be project-level or global. Support stdio or HTTP/SSE transports."
    }
  ],
  "cheatsheet": {
    "key_concepts": [
      {
        "concept": "Agentic Loop",
        "details": "stop_reason='tool_use' (autonomous) vs stop_reason='end_turn' (needs input). Claude continues making tool calls until it returns 'end_turn'."
      },
      {
        "concept": "Hub-and-Spoke",
        "details": "Central coordinator delegates to specialized sub-agents. Uses tool invocation to switch between agents."
      },
      {
        "concept": "CLAUDE.md Hierarchy",
        "details": "Project root + ~/.claude/CLAUDE.md. Project settings typically override user preferences for project-specific behavior."
      },
      {
        "concept": "tool_choice Options",
        "details": "auto (default), any (any tool), forced (specific tool). Controls which tool Claude selects."
      },
      {
        "concept": "Batch API",
        "details": "50% cost savings, 24-hour processing. Use for bulk, non-time-sensitive operations."
      },
      {
        "concept": "MCP Configuration",
        "details": "claude_settings.json with command, args, env. Supports stdio and HTTP/SSE transports."
      },
      {
        "concept": "Context Management",
        "details": "Use external storage for persistent state, CLAUDE.md for project context, tools for focused information retrieval."
      },
      {
        "concept": "Retry Patterns",
        "details": "Exponential backoff with jitter, circuit breakers, idempotent operations for safe retries."
      }
    ],
    "anti_patterns": [
      "Hardcoding credentials in tool code",
      "Not implementing timeout handling in tools",
      "Returning unstructured/free-form tool output",
      "Missing error handling in tools",
      "No retry logic for transient failures",
      "Not validating tool inputs",
      "Overwhelming responses with too much data",
      "Designing stateful agents that can't scale",
      "Ignoring rate limits on external APIs",
      "Skipping checkpointing for long operations",
      "No logging for debugging failures",
      "Designing without failure mode testing",
      "Not using structured output syntax",
      "Ignoring token/cost monitoring",
      "Not handling authentication token expiry"
    ],
    "exam_tips": [
      "Know the difference between stop_reason values - this is fundamental",
      "Understand when to use each tool_choice option",
      "Remember the 5 domain weights for exam strategy",
      "Know how to configure MCP servers",
      "Understand CLAUDE.md hierarchy and precedence",
      "Be able to design prompt structures for different tasks",
      "Know reliability patterns: retries, circuit breakers, checkpointing",
      "Understand context management strategies",
      "Remember the exam format: 60 questions, 120 minutes, 720 passing",
      "Know the 6 scenarios (4 selected per exam)"
    ]
  }
};
