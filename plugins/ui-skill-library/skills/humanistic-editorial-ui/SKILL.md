---
name: humanistic-editorial-ui
description: "Design or audit humanistic editorial interfaces with warm paper or dark surfaces, expressive type and organic ink motion. Includes Anthropic-inspired page copy, UI labels, creation flows and status messages. Excludes Claude API work, unrelated prose editing and generic minimalism alone."
---

# H-EUI::FORMAL_SPEC

For UI reviews, use the [eight-step audit](../vibe-ui-ux/references/audit.md) when available alongside the editorial checks below. Keep intentional reading space and the author's voice. A copy-only request stays focused on words.

## Target surface

Choose the layout for the actual task, available attention, input device and viewing distance at the intended UI scale. Use brand references for visual cues. An HTML prototype should preserve how the target interface works.

In a browser demo of live co-op combat, keep the objective and squad progress in a HUD safe area. Borrow the specimen’s serif title, aligned numbers and clay accent. Skip the masthead, scrolling article and accordion rows. Place the quest offer beside the tracker with the game’s controller prompts. Let players accept or dismiss it without losing aim. Mark acceptance only after server confirmation. At play scale, check that players can read progress over moving scenery, see threats and act without firing accidentally.

For a long-form web article, keep the lead, reading column and captioned figures.

## 0::LEXICON

    :=  assignment/definition
    ->  transformation/mapping
    =>  implication
    ?   optional
    !   mandatory
    ¬   prohibition
    ∧   conjunction
    ∨   disjunction
    ∩   intersection
    ∪   union
    ∈   membership
    ≈   optical target
    <=  ordered priority
    @   scope/owner
    []  sequence
    {}  set
    ()  parameterization
    |   alternative
    ∅   omit
    AT  assistive technology
    SR  screen reader
    RM  reduced motion
    UI  user interface
    AI  generative modification
    ACK server/host acknowledgement
    E   evidence
    U   user
    B   brief
    H   host contract
    V   verification

## 1::CONTRACT

INPUT := {request,target,mode,content,locale,host,constraints,evidence}
MODE := {design,implement,audit,asset}
SCOPE := requested_surface ∩ authorized_operations
PRIORITY := highest_first[explicit(B),H,defaults] within SCOPE
PRESERVE := {meaning,data,navigation,permission,state,accessible_names,brand}
STYLE := {intellectual,calm,approachable,precise,humane,timeless}
OUTPUT.locale := INPUT.locale
OUTPUT.notation := never expose this formal notation as UI copy

EXCLUDE := {Claude API work, prose editing unrelated to an interface or editorial page, generic minimalism alone}
NEVER := {invented lore,invented telemetry,unrequested product features,brand asset imitation,proprietary layout reproduction}
COSMIC_BASE := retain original rules for {cosmic subjects,celestial objects,narrative illustration,megastructure HUD}
AUTHORITY := B > H > this spec > aesthetic preference
CONFLICT(a,b) := select higher PRIORITY; preserve PRESERVE

## 2::ACTIVATION_AND_ROUTE

ANTHROPIC_BRANCH := in_scope(B) ∧ positive_request(B, Anthropic|Claude|calm editorial UI|conversational creation flow|detailed status feedback)
mention_as_data|negative_reference|EXCLUDE => ¬activate_by_keyword
ANTHROPIC_BRANCH => retain(COSMIC_BASE) ∧ apply(relevant_parts(§9..§18),SCOPE) ∧ ¬add(NEVER)
COPY_ONLY := requested_change limited_to {page_text,UI_strings,copy_review}
COPY_ONLY => §3 + §14 + applicable_state_checks(§12,§17,§18) ∧ preserve{layout,controls,behavior,keys,placeholders}
COPY_ONLY => skip(visual_pipeline) ∧ report_missing_capability_instead_of_adding_it
if ANTHROPIC_BRANCH ∧ writing_or_reviewing_visible_text => read [Voice and examples](references/voice.md)
if ANTHROPIC_BRANCH ∧ ¬COPY_ONLY ∧ mode≠asset => read relevant sections of [Anthropic design decisions](references/anthropic.md) for surface, visual hierarchy, evidence, interaction and stress tests
if ANTHROPIC_BRANCH ∧ ¬COPY_ONLY ∧ mode=asset => read [Art direction and evidence](references/anthropic.md) + §7 for illustration

theme(request,host) := explicit_theme(request) ?? host.active_theme ?? paper
dark_theme := request ∈ {warm_dark,dark_editorial,charcoal,localize(warm_dark,zh)}
both_themes := one_semantic_layout + two_palettes + preserve{focus,input,reading_position}

route(request) := [
  intent := {first_question,primary_action,reading_order,next_state},
  density := select(task_frequency,material) ∧ ¬select(visual_trend),
  pipeline := EDIT -> TYPE -> GRID -> PALETTE -> INK? -> RESPONSE -> VERIFY
]
route(mode) :=
  design    -> composition + hierarchy + state/viewport behavior
  implement -> host_primitives + affected_paths
  audit     -> observed_location × trigger × reader_cost × minimal_fix
  asset     -> requested_medium + useful_size_variants + motion_timing_if_animated
if ¬COPY_ONLY ∧ hand_drawn_motion(request) => read(references/organic-motion.md)
if mode=asset => (ink_requested ? INK : requested_medium) + relevant_checks

## 3::EDIT

EDITORIAL(article) := {title -> subject,lead -> reason_to_read,section -> progression,caption -> context,headings+captions -> coherent_outline}
TYPO_MIN := remove{color,boxes,elevation} only if hierarchy survives{scale,face,space}
HUMANIST := real_verbs + plain_consequences + recoverable_actions + preserve_input_on_failure
SWISS := shared_axes{header,title,prose,media,rules} + baseline_alignment
ASYMMETRY := balance{dense_small_ink,sparse_large_image,unequal_margins} + thumbnail_check
PRINT := matte_continuous_plane + selective_hairlines + one_clay_emphasis
SPACE := gap(label,value) < gap(paragraphs) < gap(sections)
narrow_layout => reclaim(outer_space) before reduce(legibility)

## 4::TYPE

TYPE_ROLE := {
  display:{weight:300..400,line:1.08,track:-.025,family:serif,css:.he-display},
  heading_1:{weight:400,line:1.15,track:-.020,family:serif,css:.he-h1},
  heading_2:{weight:400..500,line:1.25,track:-.010,family:serif,css:.he-title},
  body_en:{weight:400,line:1.60,track:0,family:sans,css:.he-copy:lang(en)},
  body_zh:{weight:400,line:1.75,track:+.020,family:sans,css:.he-copy:lang(zh)},
  functional:{weight:500,line:1.40,track:0,family:sans,css:.he-ui},
  annotation:{weight:400,line:1.50,track:+.010,family:sans,css:.he-note},
  code:{weight:400,line:1.60,track:0,family:mono,css:.he-code}
}
TYPE_RULES := [
  line=unitless_multiplier, track=em_letter_spacing (never additive),
  negative_heading_track @ Latin_specimen,
  language∈{zh,ja,ko} => track(display,heading_1,heading_2)=normal,
  default(display,heading_2)=400, use(real_available_weights),
  ¬faux_thin ∧ ¬faux_italic, semantic_heading_level ⟂ visual_role,
  preserve(document_outline), measure(body)≈{zh:30..38_ideographs,en:55..72_chars},
  set(language,each_passage), proof{fallback,punctuation,long_mixed_script_titles},
  overflow -> rebalance_lines -> change_span -> stack -> tune_size, ¬tracking_hack
]
TYPE_SEMANTICS := {
  editorial:chapter_rhythm+compact_heads+open_body,
  literary:expressive_serif+restrained_emphasis+measured_lines,
  contemporary_serif:classical_proportions+spare_forms+natural_contrast,
  humanist_sans:open_counters+recognizable_glyphs+clear_controls,
  mixed:serif_for_voice+sans_for_guidance,
  optical:align(visible_glyph_edges)+local_overhang_correction
}

## 5::GRID_AND_BASE_PALETTES

GRID := host_layout + shared_alignment_axes
GRID(page_example) := {12_columns|8_columns|4_columns} + asymmetric_whitespace
PAPER := warm_paper_ink(charcoal_on_ivory,clay_text,orange+sage_art)
DARK := warm_dark_minimalism(ivory_on_graphite,terracotta_accent) -> §6
PALETTE_SOURCE := assets/editorial.css
map(semantic_roles,host_native_tokens)
BOUND(region) iff grouping ∨ clipping ∨ interaction ∨ semantics
AVOID := {repeated_cards,redundant_wrappers,heavy_shadows,neon_gradients,glassmorphism,pill_clusters,excessive_radii,generic_SaaS_hero,decoration_noise}

## 6::DARK_BASE

DARK_TOKENS := {base:#141413,paper:#191919,panel:#1F1F1F,raised:#262624,field:#30302E,hover:#403E3C,muted:#87867F,secondary:#B0AEA5,ink:#FAF9F5,clay:#D97757}
DARK_SEMANTICS := {base:deepest_canvas,paper:main_background,panel:first_surface,raised:second_surface,field:input_or_popover,hover:hovered_control_or_1px_hairline,muted:supporting_information,secondary:readable_prose_or_quiet_line_art,ink:primary_heading_or_key_control,clay:accent_or_focus_or_illustration}
small_text(bg): bg∈{raised,field,hover} => muted -> secondary; bg∈{field,hover}∧text=#D97757 => secondary|ink|verified_link_color(§11); bg=clay=>text=base
INK_ART(dark) := linen_lines + charcoal_voids + terracotta_focal_point
hover -> subtle_lift; switch -> 150..250ms_ease; press -> immediate
loading∧pending∧¬RM=>one_meaningful_gesture+staggered_settle
settled|cancelled|RM=>stop_motion+retain(explicit_text_state)
DARK_AVOID := {neon,cyberpunk,gloss,glow,harsh_black_white,decorative_gradient}
ORGANIC_GEOMETRY := corner_radius:6..16px + natural_curves

## 7::INK_AND_ILLUSTRATION_BASE

INK_PIPE := abstract_function -> recognizable_object -> silhouette -> identifying_detail
DOODLE := familiar_metaphor + visible_action_label
LINE_ART := ink_contour + localized_hatching + paper_void
ORGANIC_ICON := equal_optical_mass + uneven_curve + tapered_end
NAIVE := simplified_perspective + one_exaggerated_meaningful_shape
MIN_INK := few_strokes + solid_tonal_mass + one_muted_accent
GEOMETRY := gently_irregular + slightly_asymmetric + variable_pressure
IMPERFECTION := authored_static_paths ∧ ¬continuous_random_jitter
decorative∧competes_with_task=>∅; informative=>text_equivalent; decorative=>alt=""|hidden_from_AT

## 8::RESPONSE_AND_VERIFY_BASE

AFFORDANCE := visible -> immediate_press_feedback -> explicit_state
ASYNC := pending -> confirmed_success | confirmed_failure | outcome_unknown
confirmed_success requires ACK for the named operation. Request acceptance alone confirms submission only.
confirmed_failure => retain_safe_input + available_recovery(§17)
outcome_unknown => preserve_safe_input + check_status_if_available + retry_only_if_safe
MOTION_SEQUENCE := lead_gesture -> delayed_details -> moving_hold -> rest
LOOP := closed_pose + closed_velocity + secondary_stroke_settle + line_boil
UI_MOTION := play_once | while_pending; stop_on_every_exit; retain(text_state)
RM=>final_frame_immediately ∧ interaction_independent_of_animation
CHECK_BASE := {gray_hierarchy,small_silhouette,320px,tablet,desktop,200%_text,keyboard_order,visible_focus,touch,high_contrast,RM,host_state}
CONTRAST := normal_text/bg>=4.5 ∧ (large_text|essential_graphics)/bg>=3
REPORT := verified_outcomes ⊥ untested_assumptions

## 9::ANTHROPIC_BRANCH_META

TRIGGER := ANTHROPIC_BRANCH@§2
INTENT := calm_editorial+generous_whitespace+warm_neutral_surface+restrained_orange+quiet_border+conversational_copy
LEGIBILITY := reader_question + first_useful_content_or_action immediately_clear
SURFACE := select(dominant_task, per_region) -> read | retrieve | explain | create | execute
FLOW := supported_only{prompt,import,local_refine,inline_comment,share_draft,export,handoff}
PRESERVE += original_brief{objects,names,rules,data_model,interaction_requirements}
STYLE_TEST := remove(accent,art) -> subject + reading_order + distinction{claim,evidence,action} survive
BRAND := original_visual_language ∧ ¬{Anthropic_logo,Claude_logo,proprietary_illustration,exact_layout,brand_asset}

## 10::ANTHROPIC_LAYOUT

read|retrieve|explain => §3..§5 + [Page selection](references/composition.md) + surface examples in references/anthropic.md
read => question_or_finding -> conditions -> figure_or_example -> interpretation+limits; ¬forced_CTA
retrieve => query_or_topic -> scannable_rows -> detail -> restore{query,filters,position,focus}
explain => real_task -> visible_input_and_result -> intervention_or_supported_action
create|execute => choose only necessary regions below. Desktop and mobile examples apply to workspaces. A shell is optional. Keep prose measure (§4) inside a wider work area.
DESKTOP := {left_nav(width≈220..248px,quiet,persistent,light_selected_surface,clear_text,small_accent_marker),main(reading_column≈720..920px iff text_led; wider_canvas iff visual|file|prototype|inspection),context?(references,file_details,model,permissions,versions,diagnostics),bottom_dock(input|primary_action,stable_while_active)}
MOBILE := {top_bar+expandable_drawer,visible_without_scroll{title,current_state,primary_operation},bottom_sheet|drawer{references,diagnostics},input|primary_action within_thumb_reach_above_keyboard}
TEMPLATE.conversation := header{workspace,model}+output+inline{references,attachments}+generation_state+input{tools,attachments,send}; user_messages=simple; assistant_column=wider; blocks={code,tables,files,citations}; output_stable_while_streaming
TEMPLATE.creative := {project_title,save_state,canvas|document,inline_comments,local_controls,context{versions,permissions,assets},refinement_input,export|handoff}; local_controls->selected_region; selection+affected_area visible_before_apply
TEMPLATE.execution := {task_title,current_stage?,stage_list?{completed,active,waiting,failed},result_summary,output,available_actions{retry,continue,stop,inspect}}; stages iff verifiable; else name_known_operation; preserve(completed_output,on_late_failure)

## 11::ANTHROPIC_TOKENS

A_TOKENS := local_adaptation(assets/editorial.css, .he[data-he-palette="warm"]) + optional(data-theme="dark"@same_root)
ROLE := {art:orange,decorative_rule:line,edge:secondary,link_or_focus:clay,status_text:success|warning|error} -> verify_on_actual_surface(§8)
ART_ONLY := {restrained_orange:#D97757,warning_amber:#B7791F,error_red:#B65345,success_green:#5D795F} on warm_canvas; ¬assume_text_contrast
TYPE_CHOICE := §4 for editorial UI; public_brand_artifact_if_requested -> references/anthropic.md; preserve host fonts and language coverage
A_TYPO := {title:warm_serif?,controls:clear_sans,metadata:clear_sans,long_text:clear_sans,code|id|diagnostics:mono,line_height_long:1.6..1.75,radius:8..18px}
A_AVOID := {fullscreen_blur,glossy_glass,neon_gradient,dense_ornament,constant_motion}

## 12::STATE_MODEL

STATE_QUESTIONS := [now,completed_if_known,next_action_if_useful] (review prompts, omit redundant text)
STATE.examples := localize(§12..§17) ∩ verified_facts ∩ host_capabilities ∩ current_permissions
STATE := {
  idle:{visual:quiet_neutral_text+icon,copy:ready|waiting,action:start|choose},
  loading:{visual:breathing_small|linear,copy:current_stage,action:view|cancel},
  streaming:{visual:stable_output+low_contrast_caret,copy:generating,action:stop|continue},
  complete:{visual:checkmark+retained_result,copy:confirmed_result+verified_timestamp?,action:view|copy|export|continue},
  needs_attention:{visual:amber_surface+explanation,copy:affected_area,action:review|adjust|continue},
  failed:{visual:red_marker+preserved_output,copy:impact+known_cause?,action:safe_retry|replace|inspect},
  outcome_unknown:{visual:neutral_notice,copy:unconfirmed_operation+known_local_state?,action:check_status_if_available},
  interrupted:{visual:neutral_pause,copy:retained,action:resume|copy},
  offline:{visual:network_indicator+limitation,copy:local_save|unavailable,action:reconnect|continue_locally},
  empty:{visual:sparse_illustration|icon,copy:belongs_here,action:create|import|adjust},
  limited:{visual:usage_or_capacity,copy:limit+reset_if_known,action:wait|switch|enable_available}
}
STAGE_LABELS := event_backed_examples{"Reading the file","Preparing the preview"} ∧ ¬simulate_steps_with_timers
PERCENTAGE := show iff measurable_basis
STREAM := output_position_stable ∧ ¬force_autoscroll(if U_scrolled_up) ∧ announce(milestones_only)
EVENT := bind(operation,target,request,revision_if_available); stale => ¬overwrite_current ∧ ¬announce_as_current; reconcile_committed_effects_separately
cancel_requested ≠ cancelled; local_stop ≠ confirmed_remote_stop; timeout ≠ confirmed_failure
generation_stopped=>preserve(safe_generated_prefix)+offer_supported{Resume_if_resumable,Copy}
SUCCESS := persistent_inline{Completed,Saved_just_now,View,Copy_link}+toast_for_low_risk
WARNING := amber_inline{what_happened,what_affected,Continue,Review}
ERROR := block{title,impact,known_cause?,available_recovery?}+technical_codes@details+retain_safe_partial
LIMITS := separate{approaching_limit,reached_limit(reset_if_known),capacity_retry,confirmed_incident(status_source)}
¬merge{local_limit,capacity,outage}@generic_error

## 13::COMPONENT_AND_MOTION_RULES

COMPONENT := {Toast:short_low_risk{copied,saved,favorited},InlineMessage:local{validation,parsing,permission,citation,local_generation},Banner:page_level{connection,maintenance,version,permission,service},Progress:measurable{upload,export,indexing},StageFeedback:open_ended{generation,analysis}}
STATUS := text + icon + structure; ¬color_only
TIMING := {hover:≈120ms,drawer_sheet:≈220..280ms,toast_enter:≈180ms,loading_breath:≈1.4s,stream_caret:≈900ms}
MOTION_PURPOSE := {causality,selection,progress,completion}
MOTION_FORBID := {camera_shake,fast_pulse,large_jump,continuous_decoration}

## 14::COPY_RULES

VOICE := write for the reader's next decision. Name the object and what changes. Let a concrete example carry the benefit.
PAGE := specific_subject_or_real_question -> useful_claim -> example_or_evidence -> relevant_limit
PRODUCT := familiar_task -> what_the_reader_does -> visible_result. Name the actor when control changes hands.
RESEARCH := separate{observed_result,interpretation,open_question}. Keep conditions beside the claim they qualify.
CONTROL := familiar_verb + object_if_ambiguous. Explain consequential effects before confirmation. Avoid slogans on controls.
STATUS := affected_object + verified_state + useful_next_step? (§12,§17). Distinguish local changes from remote ACK.
RHYTHM := short_anchor + explanation_as_needed. Headings advance the argument. Captions explain what to notice. Cut repeated promises.
LOCALE := natural_syntax(OUTPUT.locale) + host_terms + preserve{names,units,variables,plural_rules,accessible_meaning}
EDIT_PASS := read(title,lead,action) together -> remove_echoes -> check_each_claim_against(E) -> read_labels_alone
¬invent{telemetry,usage_value,reset_time,incident_detail,cause,retention,capability}

## 15::EMPTY_AND_ILLUSTRATION_RULES

EMPTY_ILLUSTRATION := task_guidance + next_action_hint; size≈160..240px; ¬compete(primary_operation)
ILL_STYLE := {forms:{leaf,seed,folded_paper,stem,stone,cloud,orbital_curve},marks:{paper_grain,dry_ink,uneven_weight,registration_imperfection},palette:mostly{warm_charcoal,muted_brown,soft_grey},accent:one{focal_mark,growth_point,annotation,completed_contour},composition:open+generous_space,task_specific_metaphor,¬{photorealism,glossy_3D,hard_gradient,complex_perspective,dense_hatching,excessive_expression}}
ILL_TEXT := text_outside_illustration unless essential(task)
EMPTY_MAP := {new_project->{unopened_paper,centered_fold|roll,orange_corner}->Create_project,waiting_input->{seed,baseline,curved_shoot,orange_growth}->Write_prompt|Add_file,file_analysis->{2|3_floating_pages,sparse_marks}->Upload|Inspect,task_complete->{closing_line|closed_shape,calm_loop|seal}->View|Continue,no_search_result->{blank_page,misplaced_orange_mark}->Adjust_search,no_files->{paper_folder,visible_opening}->Add_file,permission_required->{page+thin_boundary}->Request_access,offline->{stable_page+stone+disconnected_mark}->Reconnect|Edit_locally,error->{torn_edge,repair_stitch,orange_repair_point}->Try_again|Inspect}
ILL_MOTION := {new_project:slow_unfold_once,waiting_input:static,active_wait:gentle_growth_every_2..3s_until_settle,file_analysis:marks_along_edge_while_active,complete:draw_final_contour_once_then_static,error:interrupt+repair_once_then_stop,RM:static_frame+text_state}
EMPTY_LAYOUT := [illustration?,specific_title,1..2_line_explanation,1_primary_action_if_available,?secondary_action]
EMPTY_RULES := primary_input_visible_if_task_can_start_directly ∧ secondary=text|quiet_outline ∧ panel_state=local ∧ preserve(nav)

## 16::INTERACTION_RULES

INPUT_DISCOVERY := {primary_input_visible_on_first_load@{conversation,creation},scroll=>compact_dock|Continue,placeholder:task_specific("Describe what you want to make"),focus:border+background+label_change∧¬glow_only,keys:{Tab,Shift+Tab,Enter,Shift+Enter,Escape,ArrowKeys},send¬hidden_shortcut_only}
FILE_DROP := [detected->highlight_zone+"Release to add the file",accepted->show{name,type,size}+upload|parse,ready->"Added and ready to analyze"+next_action]
FILE_RULES := reject_unsupported_immediately+accepted_formats+recovery; retain(input,during_upload); removable_before_analysis; acceptance_unambiguous
CITATION := inline_compact_marker@claim|paragraph->keyboard_focusable+SR_readable->expand{title,location,excerpt,open_source?}@sidepanel|popover|disclosure; preserve(scroll,answer); close=>focus(trigger)
AI_REVISION := preserve(original_until_accept|explicit_autosave) + preview(affected_region,broad_change) + verify_target_at_write
conflict => preserve(current_document,safe_suggestion) + explain_changed_scope + repreview_if_supported
if revision_support => every_modification=new_revision+recoverable_previous; actions=supported_only{Undo,Restore_previous,Compare}; metadata_from_host_only
if ¬safe_apply => non_destructive_preview + manual_transfer_if_available; ¬promise_history_or_undo
IME := composing|candidate_commit => ¬submit ∧ ¬hijack{Enter,Escape,ArrowKeys}; preserve(native_multiline_keys)
LONG_RESPONSE := headings=>visible_outline(hierarchical,predictable,collapsible)+current_section_indicator+Back_to_top; preserve{code,table,citation_positions}@stream
SIDEBAR := collapse_control(label="Collapse sidebar")+preserve_state?+collapsed_tooltips+focus_labels; mobile=>drawer+visible_close+Escape; ¬cover{primary_input,current_error}
KEYBOARD := {Tab:forward_reading_order,Shift+Tab:backward,Enter:activate|submit_if_permitted,Shift+Enter:newline_multiline,Escape:close{popover,drawer,temp_mode},ArrowKeys:move{menu,tab,list,outline},Cmd/Ctrl+K:command_or_search_if_provided,Cmd/Ctrl+Enter:submit iff visibly_documented}
A11Y := focus_visible_always ∧ contain_focus_only_in_modal ∧ return_focus_on_close ∧ async_state->concise_live_status ∧ interactive_icon->accessible_name ∧ ¬color_only

## 17::ERROR_RECOVERY

ACTIONABLE_ERROR := {what_happened,why_it_matters,what_user_can_do_now}
RECOVERY_MAP := available_only{transient∧safe_to_repeat->Try_again,invalid_or_unreadable_file->Replace_file,connection->Reconnect,permission->Request_access,technical->View_details}
ERROR_RULES := retain(safe_input)+retain(safe_partial_output)+link(existing_settings|support if no_local_recovery)

## 18::RESOURCE_AND_VERIFICATION

- [Voice](references/voice.md) → use for the writing branch in §2, including localized examples and source notes.
- [Organic motion](references/organic-motion.md) → ink timing and loop review. [Offline examples](assets/motion.html) and [Canvas source](assets/motion.js).
- [Composition](references/composition.md) → select the relevant layout, art, motion, responsive and test guidance for the target surface.
- [Scoped CSS](assets/editorial.css) → `.he` for paper and `.he[data-theme="dark"]` for charcoal. Map roles to native tokens.
- [SVG symbols](assets/icons.svg) → inline once. [Day](assets/landscape.svg) and [night](assets/night.svg) are alternate ink treatments.
- [Offline specimen](assets/index.html) → reuse type, spacing and ink details. Adopt page sections or disclosure rows only when the task calls for them. Omit its wordmark, landscape and copy by default.

COPY_CHECK := §14.EDIT_PASS + localized_examples(references/voice.md) if ANTHROPIC_BRANCH ∧ copy_in_scope
if COPY_ONLY => COPY_CHECK + applicable_state_checks + preserve_contract(§2); skip layout, CSS and motion tests
else VERIFY := applicable_only(SCOPE) [
  subject+state_or_finding+next_step_if_any discoverable≈3s (design target, report timing only if observed),
  STYLE_TEST,width_fit(task),CHECK_BASE,contrast,host_state,figure=>units+conditions+text_equivalent,
  review(STATE_QUESTIONS),distinguish{streaming,complete,interrupted,outcome_unknown,limited,capacity,incident},
  preserve(safe_generated_work,on_recoverable_failure),status_non_color,message_proximity{page,local},
  show{refine,share,export,handoff} only_if in_scope_and_supported,exclude{brand_asset,exact_proprietary_layout},
  cosmic_tokens|motifs iff B_requests_cosmic,empty=>task_metaphor_if_helpful+one_available_primary_action_at_most,
  file_drop=>{detected,accepted,ready},citation=>position_preserved,AI=>{conflict,safe_recovery,supported_revision_actions},
  long_response=>heading_navigation,sidebar=>pointer+keyboard_collapse_reopen,IME=>candidate_commit_without_submit,
  actionable_error=>available_next_step_if_any,async=>announced_without_disruption
]
EVIDENCE := report{verified,simulated,isolated,live,untested} separately
PROVENANCE := {workflow_model<-Anthropic_public_Claude_Design_description{prompt_creation,import,inline_comment,direct_edit,adjustment,collaboration,export,handoff},status_model<-Claude_Help_Center{approaching|reached_limit,temporary_capacity,confirmed_incident}}
