// src/components/ModuleForm.jsx
import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Box
} from "@mui/material";
import { Formik, FieldArray } from "formik";
import * as Yup from "yup";
import CloseIcon from "@mui/icons-material/Close";
import store from "../stores/ModuleStore";
import mcaSubjects from "../data/mcaSubjects";

export default function ModuleForm({ open, onClose, editingModule }) {
  // default values for create mode
  const initial = {
    subject: "",
    moduleName: "",
    topics: [""],
    dateFrom: "",
    dateTo: "",
    title: "",
    numQuestions: 3,
    batch: store.batches[0] || ""
  };

  // if editingModule is present, use that as initial values
  const initialValues = editingModule
    ? {
        subject: editingModule.subject || "",
        moduleName: editingModule.moduleName || "",
        topics: editingModule.topics && editingModule.topics.length > 0 ? editingModule.topics : [""],
        dateFrom: editingModule.dateFrom || "",
        dateTo: editingModule.dateTo || "",
        title: editingModule.title || "",
        numQuestions: editingModule.numQuestions || 3,
        batch: editingModule.batch || store.batches[0] || ""
      }
    : initial;

  const schema = Yup.object({
    subject: Yup.string().required("Required"),
    moduleName: Yup.string().required("Required"),
    topics: Yup.array()
      .of(Yup.string().required("Topic required"))
      .min(1, "Add at least one topic"),
    dateFrom: Yup.date().required("Start date required"),
    dateTo: Yup.date()
      .min(Yup.ref("dateFrom"), "End date must be after start")
      .required("End date required"),
    title: Yup.string().required("Required"),
    numQuestions: Yup.number().min(1).max(50).required("Required"),
    batch: Yup.string().required("Required")
  });

  const isEditMode = !!editingModule;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>
        {isEditMode ? "Edit Weekly AI Quiz Module" : "Create Weekly AI Quiz Module"}
        <IconButton onClick={onClose} sx={{ position: "absolute", right: 8, top: 8 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          store.setLoading(true);

          // simulate server wait
          setTimeout(() => {
            if (isEditMode) {
              // update existing module
              store.updateModule(editingModule.id, values);
              store.setToast({ severity: "success", message: "Module updated" });
            } else {
              // create new module
              store.addModule(values);
              store.setToast({ severity: "success", message: "Module created" });
            }

            store.setLoading(false);
            setSubmitting(false);
            resetForm();
            onClose();
          }, 900);
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleSubmit,
          isSubmitting
        }) => (
          <>
            <DialogContent dividers>
              <TextField
                label="Subject"
                select
                fullWidth
                margin="normal"
                name="subject"
                value={values.subject}
                onChange={handleChange}
                helperText={touched.subject && errors.subject}
                error={!!(touched.subject && errors.subject)}
              >
                {mcaSubjects.map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                label="Module Name"
                fullWidth
                name="moduleName"
                margin="normal"
                value={values.moduleName}
                onChange={handleChange}
                helperText={touched.moduleName && errors.moduleName}
                error={!!(touched.moduleName && errors.moduleName)}
              />

              <FieldArray name="topics">
                {({ push, remove }) => (
                  <>
                    <Box sx={{ mt: 1, mb: 1 }}>
                      {values.topics.map((t, i) => (
                        <Box key={i} sx={{ display: "flex", gap: 1, mb: 1 }}>
                          <TextField
                            label={`Topic ${i + 1}`}
                            fullWidth
                            value={t}
                            name={`topics.${i}`}
                            onChange={handleChange}
                            helperText={touched.topics?.[i] && errors.topics?.[i]}
                            error={!!(touched.topics?.[i] && errors.topics?.[i])}
                          />
                          <IconButton
                            onClick={() => remove(i)}
                            disabled={values.topics.length === 1}
                          >
                            <CloseIcon />
                          </IconButton>
                        </Box>
                      ))}

                      <Button variant="outlined" onClick={() => push("")}>
                        Add Topic
                      </Button>
                    </Box>
                  </>
                )}
              </FieldArray>

              <Box sx={{ display: "flex", gap: 2 }}>
                <TextField
                  type="date"
                  name="dateFrom"
                  value={values.dateFrom}
                  onChange={handleChange}
                  label="From"
                  InputLabelProps={{ shrink: true }}
                  helperText={touched.dateFrom && errors.dateFrom}
                  error={!!(touched.dateFrom && errors.dateFrom)}
                />
                <TextField
                  type="date"
                  name="dateTo"
                  value={values.dateTo}
                  onChange={handleChange}
                  label="To"
                  InputLabelProps={{ shrink: true }}
                  helperText={touched.dateTo && errors.dateTo}
                  error={!!(touched.dateTo && errors.dateTo)}
                />
              </Box>

              <TextField
                label="Title"
                fullWidth
                name="title"
                margin="normal"
                value={values.title}
                onChange={handleChange}
                helperText={touched.title && errors.title}
                error={!!(touched.title && errors.title)}
              />

              <TextField
                label="Number of Questions"
                type="number"
                name="numQuestions"
                margin="normal"
                value={values.numQuestions}
                onChange={handleChange}
                helperText={touched.numQuestions && errors.numQuestions}
                error={!!(touched.numQuestions && errors.numQuestions)}
              />

              <TextField
                select
                label="Assign to Batch/Section"
                name="batch"
                value={values.batch}
                onChange={handleChange}
                fullWidth
                margin="normal"
                helperText={touched.batch && errors.batch}
                error={!!(touched.batch && errors.batch)}
              >
                {store.batches.map((b) => (
                  <MenuItem key={b} value={b}>
                    {b}
                  </MenuItem>
                ))}
              </TextField>
            </DialogContent>

            <DialogActions>
              <Button onClick={onClose} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button onClick={handleSubmit} variant="contained" disabled={isSubmitting}>
                {isSubmitting
                  ? isEditMode
                    ? "Updating..."
                    : "Saving..."
                  : isEditMode
                  ? "Update Module"
                  : "Create Module"}
              </Button>
            </DialogActions>
          </>
        )}
      </Formik>
    </Dialog>
  );
}
